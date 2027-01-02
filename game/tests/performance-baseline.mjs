import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const baseUrl = 'http://127.0.0.1:8001';
const server = spawn('python3', ['-m', 'http.server', '8001', '--bind', '127.0.0.1'], {
  cwd: process.cwd(),
  stdio: 'ignore',
});
let browser;

function percentile(values, fraction) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil(fraction * sorted.length) - 1)];
}

function summarize(samples, key) {
  const values = samples.map(sample => sample[key]).filter(Number.isFinite);
  return {
    n: values.length,
    p50: percentile(values, 0.50),
    p95: percentile(values, 0.95),
    max: values.length ? Math.max(...values) : null,
  };
}

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The local server may need another moment to bind its port.
    }
    await delay(250);
  }
  throw new Error('The local benchmark server did not start.');
}

try {
  await waitForServer();
  browser = await chromium.launch({
    headless: true,
    args: [
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--disable-dev-shm-usage',
    ],
  });

  const ordinaryPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await ordinaryPage.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  assert.equal(
    await ordinaryPage.evaluate(() => typeof window.__SAND_REMOVE_TEST__),
    'undefined',
    'Benchmark hooks must not be exposed during ordinary play without ?test=1.',
  );
  await ordinaryPage.close();

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const browserErrors = [];
  page.on('pageerror', error => browserErrors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') browserErrors.push(message.text());
  });

  const response = await page.goto(`${baseUrl}/?test=1&benchmark=1`, { waitUntil: 'domcontentloaded' });
  assert.equal(response?.status(), 200);
  const deadline = Date.now() + 120_000;
  let boot = null;
  while (Date.now() < deadline) {
    boot = await page.evaluate(() => {
      const api = window.__SAND_REMOVE_TEST__;
      const loading = document.querySelector('#loading');
      return {
        api: !!api,
        ready: api?.getSnapshot().ready ?? false,
        loadingHidden: !!loading?.classList.contains('hidden'),
        loadingDetail: document.querySelector('#loading-detail')?.textContent || '',
      };
    });
    if (boot.ready && boot.loadingHidden) break;
    await delay(500);
  }
  assert.ok(boot?.ready && boot?.loadingHidden,
    `Game did not become ready for benchmark: ${JSON.stringify(boot)}`);

  await mkdir('test-results', { recursive: true });
  const samples = [];
  let world = null;
  const evaluateSample = async (warmup, index) => {
    const evaluation = page.evaluate(async ({ warmup }) => {
      const api = window.__SAND_REMOVE_TEST__;
      const waitFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
      const reset = api.resetBenchmarkWorld();
      if (warmup) {
        api.benchmarkDig();
        await waitFrame();
        return { warmup: true, reset };
      }
      const startedAt = performance.now();
      const sample = api.benchmarkDig();
      const visibleAt = await waitFrame();
      sample.editToVisibleMs = visibleAt - startedAt;
      return { warmup: false, reset, sample };
    }, { warmup });
    let timeoutHandle;
    try {
      return await Promise.race([
        evaluation,
        new Promise((_, reject) => {
          timeoutHandle = setTimeout(() => reject(new Error(`Benchmark sample ${index} exceeded 60 seconds.`)), 60_000);
        }),
      ]);
    } finally {
      clearTimeout(timeoutHandle);
    }
  };

  // Warm-up samples use the same fixed-seed world as the measured samples.
  for (let i = 0; i < 10; i++) {
    await evaluateSample(true, `warmup-${i + 1}`);
    if ((i + 1) % 5 === 0) console.log(`Completed ${i + 1}/10 warm-up digs.`);
  }

  // Sample actual requestAnimationFrame intervals independently from the
  // edit-to-next-visible-frame latency measured for each operation below.
  await page.evaluate(() => {
    const sampler = { last: null, deltas: [], rafId: 0 };
    const tick = timestamp => {
      if (sampler.last !== null) sampler.deltas.push(timestamp - sampler.last);
      sampler.last = timestamp;
      sampler.rafId = requestAnimationFrame(tick);
    };
    window.__SAND_REMOVE_FRAME_SAMPLER__ = sampler;
    sampler.rafId = requestAnimationFrame(tick);
  });

  const measured = await page.evaluate(async () => {
    const api = window.__SAND_REMOVE_TEST__;
    const samples = [];
    let world = null;
    const waitFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
    for (let i = 0; i < 100; i++) {
      world = api.resetBenchmarkWorld();
      const startedAt = performance.now();
      const sample = api.benchmarkDig();
      const visibleAt = await waitFrame();
      sample.editToVisibleMs = visibleAt - startedAt;
      samples.push({ ...sample, index: i + 1 });
    }
    return { samples, world };
  });
  samples.push(...measured.samples);
  world = measured.world;
  console.log("Completed 100/100 measured digs in one browser-side batch.");

  const frameTimesMs = await page.evaluate(() => {
    const sampler = window.__SAND_REMOVE_FRAME_SAMPLER__;
    if (!sampler) return [];
    cancelAnimationFrame(sampler.rafId);
    delete window.__SAND_REMOVE_FRAME_SAMPLER__;
    return sampler.deltas;
  });

  const result = await page.evaluate(() => {
    const api = window.__SAND_REMOVE_TEST__;
    const render = api.getRenderSnapshot();
    const gl = document.createElement('canvas').getContext('webgl2');
    const debug = gl?.getExtension('WEBGL_debug_renderer_info');
    return {
      environment: {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        viewport: { width: innerWidth, height: innerHeight, devicePixelRatio },
        hardwareConcurrency: navigator.hardwareConcurrency ?? null,
        deviceMemoryGb: navigator.deviceMemory ?? null,
        webglVersion: render?.version ?? null,
        gpuVendor: debug ? gl.getParameter(debug.UNMASKED_VENDOR_WEBGL) : null,
        gpuRenderer: debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : null,
        performanceMemoryAvailable: typeof performance.memory !== 'undefined',
      },
      finalRender: render,
    };
  });
  result.world = world;
  result.warmupCount = 10;
  result.samples = samples;
  result.frameTimesMs = frameTimesMs;

  assert.equal(result.samples.length, 100, 'Exactly 100 measured digs must complete.');
  assert.ok(result.samples.every(sample => sample.amount > 0), 'Every measured dig must remove at least one grain.');
  assert.deepEqual(browserErrors, [], `Unexpected browser errors: ${browserErrors.join(' | ')}`);

  const timingKeys = [
    'targetSelectionMs', 'bloodDigMs', 'settleMs', 'waterStepMs',
    'worldCountMs', 'fullGrainRebuildMs', 'worldCopyMs', 'base64Ms',
    'jsonSerializeMs', 'localStorageMs', 'uiUpdateMs',
    'synchronousTotalMs', 'editToVisibleMs',
  ];
  const summary = Object.fromEntries(timingKeys.map(key => [key, summarize(result.samples.map(s => ({
    [key]: key === 'editToVisibleMs' ? s[key] : s.timings[key],
  })), key)]));
  const frameSummary = {
    n: result.frameTimesMs.length,
    p50: percentile(result.frameTimesMs, 0.50),
    p95: percentile(result.frameTimesMs, 0.95),
    max: result.frameTimesMs.length ? Math.max(...result.frameTimesMs) : null,
  };
  const report = {
    status: 'passed',
    baseline: 'Alpha 0.6 main source; test-only benchmark hooks behind ?test=1',
    fixedSeed: result.world.seed,
    world: result.world,
    warmupDigsExcluded: result.warmupCount,
    measuredDigs: result.samples.length,
    environment: result.environment,
    timingsMs: summary,
    frameTimeMs: frameSummary,
    finalGrainInstances: result.finalRender?.grainInstances ?? null,
    finalDrawCalls: result.finalRender?.drawCalls ?? null,
    finalTriangles: result.finalRender?.triangles ?? null,
    memoryStartBytes: result.samples[0]?.memoryUsedJSHeapSize ?? null,
    memoryEndBytes: result.samples.at(-1)?.memoryUsedJSHeapSize ?? null,
    limitations: [
      'Chromium headless with SwiftShader/software WebGL on GitHub Actions; not a physical desktop or Android measurement.',
      'Each measured dig starts from the same fixed-seed world to keep the target/workload comparable; this is a repeatable single-grain edit baseline, not a broad gameplay workload distribution.',
      'performance.memory is reported only when Chromium exposes it.',
      'All measured operations run in one browser-side batch to avoid host-to-browser round-trip gaps contaminating RAF intervals.',
    ],
    samples: result.samples,
    frameTimesMs: result.frameTimesMs,
  };

  await mkdir('test-results', { recursive: true });
  await writeFile('test-results/performance-baseline.json', JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    status: report.status,
    fixedSeed: report.fixedSeed,
    measuredDigs: report.measuredDigs,
    environment: report.environment,
    timingsMs: report.timingsMs,
    frameTimeMs: report.frameTimeMs,
    artifact: 'test-results/performance-baseline.json',
  }, null, 2));
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
