import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const baseUrl = 'http://127.0.0.1:8000';
const server = spawn('python3', ['-m', 'http.server', '8000', '--bind', '127.0.0.1'], {
  cwd: process.cwd(),
  stdio: 'ignore',
});
let browser;


async function waitForGameBoot(page, label, runtimeErrors) {
  let waitFailure = null;
  try {
    await page.waitForFunction(() => {
      const testApi = window.__SAND_REMOVE_TEST__;
      if (!testApi) return false;
      return testApi.getSnapshot().ready
        || document.querySelector('#loading-detail')?.classList.contains('error');
    }, null, { timeout: 90_000 });
  } catch (error) {
    waitFailure = error.message;
  }

  const diagnostics = await page.evaluate(() => {
    const detail = document.querySelector('#loading-detail');
    const testApi = window.__SAND_REMOVE_TEST__;
    return {
      title: document.title,
      readyState: document.readyState,
      userAgent: navigator.userAgent,
      testApiPresent: !!testApi,
      snapshot: testApi ? testApi.getSnapshot() : null,
      loadingDetail: detail?.textContent || '',
      loadingClasses: detail?.className || '',
      loadingVisible: !!detail && getComputedStyle(detail).display !== 'none',
      canvas: (() => {
        const canvas = document.querySelector('#game');
        return canvas ? {
          width: canvas.width,
          height: canvas.height,
          clientWidth: canvas.clientWidth,
          clientHeight: canvas.clientHeight,
        } : null;
      })(),
      webglAvailable: (() => {
        const canvas = document.createElement('canvas');
        return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
      })(),
      bodyText: document.body.innerText.slice(0, 1600),
    };
  });

  if (waitFailure || !diagnostics.snapshot?.ready) {
    await mkdir('test-results', { recursive: true });
    await page.screenshot({
      path: `test-results/${label}-boot-failure.png`,
      fullPage: true,
    }).catch(() => {});
    throw new Error(
      `${label} game boot failed. Wait failure: ${waitFailure || 'none'}. Diagnostics: ${JSON.stringify(diagnostics)}. Browser errors: ${runtimeErrors.join(' | ')}`,
    );
  }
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
  throw new Error('The local game server did not start.');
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

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.route('**/favicon.ico', route => route.fulfill({ status: 204, body: '' }));
  const runtimeErrors = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') runtimeErrors.push(message.text());
  });

  const response = await page.goto(`${baseUrl}/?test=1`, { waitUntil: 'domcontentloaded' });
  assert.equal(response?.status(), 200, 'The game page must load successfully.');

  await waitForGameBoot(page, 'desktop', runtimeErrors);
  await page.waitForFunction(() => {
    const stats = window.__SAND_REMOVE_TEST__?.getRenderSnapshot();
    return stats && stats.drawCalls > 0 && stats.triangles > 0;
  }, null, { timeout: 30_000 });

  const initial = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(initial.ready, true, 'Blood WASM and the Three.js scene must finish booting.');
  assert.ok(initial.grainCount > 1_000, `Expected a populated Blood grain volume, got ${initial.grainCount}.`);

  const render = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getRenderSnapshot());
  assert.equal(render.backend, 'WebGL', 'The visible game must use the WebGL renderer.');
  assert.match(render.version, /WebGL/i, 'A real WebGL context must be active.');
  assert.equal(render.materialUsesMissingVertexColors, false,
    'Instanced grains must not multiply their warm instance colors by a missing vertex-color attribute.');
  assert.ok(render.firstGrainColor && render.firstGrainColor[0] > 0.5 && render.firstGrainColor[1] > 0.3,
    'Individual grain instances must carry visible warm sand colors.');
  assert.ok(render.canvasWidth >= 800 && render.canvasHeight >= 600, 'The 3D canvas must have a real drawing buffer.');
  assert.ok(render.grainInstances > 1_000, 'The Three.js scene must contain thousands of individual grain instances.');
  assert.ok(render.drawCalls > 0 && render.triangles > 0, 'Three.js must submit actual 3D geometry to WebGL.');
  assert.equal(render.shorelinePresent, true, 'A visible beach/ocean scene must include the shoreline and animated water surface.');
  assert.ok(render.wetSandGrainInstances > 0, 'Individual grains near the waterline must receive a damp-sand tint.');
  assert.ok(render.wetSandSampleLightness < render.wetSandReferenceLightness,
    'Damp shoreline grains must be darker than their dry-sand shading baseline.');
  assert.equal(render.buyerVisibleFromCamera, true, 'The Field Buyer station must be visible from the first-person starting view.');
  assert.equal(render.handsVisible, true, 'The starting bare-hands tool must be visible in first person.');


  await page.evaluate(() => window.__SAND_REMOVE_TEST__.aimAtFirstGrain());
  const target = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getAimTarget());
  assert.ok(target && Number.isInteger(target.x) && Number.isInteger(target.y) && Number.isInteger(target.z),
    'The center crosshair must resolve to a real occupied Blood voxel.');
  await page.waitForFunction(() => window.__SAND_REMOVE_TEST__.getRenderSnapshot().targetMarkerVisible);


  await mkdir('test-results', { recursive: true });
  await page.screenshot({ path: 'test-results/three-dimensional-sand-before-dig.png' });

  await page.evaluate(() => window.__SAND_REMOVE_TEST__.performDig());
  const afterDig = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(afterDig.economy.grains, 1, 'Digging must increment Blood-owned bag inventory.');
  assert.equal(afterDig.economy.removed, 1, 'Blood must account for exactly one removed grain.');
  assert.equal(afterDig.grainCount, initial.grainCount - 1, 'The Blood voxel volume must lose exactly one grain.');

  const afterRender = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getRenderSnapshot());
  assert.equal(afterRender.grainInstances, afterDig.grainCount, 'The Three.js instances must match Blood occupancy after removal.');
  await page.screenshot({ path: 'test-results/three-dimensional-sand-after-dig.png' });

    const mobilePage = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mobileErrors = [];
  mobilePage.on('pageerror', error => mobileErrors.push(error.message));
  mobilePage.on('console', message => {
    if (message.type() === 'error') mobileErrors.push(message.text());
  });
  const mobileResponse = await mobilePage.goto(`${baseUrl}/?test=1`, { waitUntil: 'domcontentloaded' });
  assert.equal(mobileResponse?.status(), 200, 'The mobile game page must load successfully.');
  await waitForGameBoot(mobilePage, 'mobile', mobileErrors);
  const mobileRender = await mobilePage.evaluate(() => window.__SAND_REMOVE_TEST__.getRenderSnapshot());
  assert.equal(mobileRender.backend, 'WebGL');
  assert.equal(mobileRender.shorelinePresent, true);
  assert.equal(mobileRender.buyerVisibleFromCamera, true, 'The Field Buyer should be visible from the opening portrait view too.');
  assert.equal(mobileRender.handsVisible, true);
  assert.ok(await mobilePage.locator('#pad').isVisible(), 'The touch movement pad must be visible on mobile.');
  assert.ok(await mobilePage.locator('#sprint').isVisible(), 'The touch sprint button must be visible on mobile.');
  assert.ok(await mobilePage.locator('#dig').isVisible(), 'The mobile DIG control must be visible.');
  assert.ok(await mobilePage.locator('#mobile-help').isVisible(), 'Mobile-specific instructions must be visible.');
  const helpBox = await mobilePage.locator('#mobile-help').boundingBox();
  const statsBox = await mobilePage.locator('.stats').boundingBox();
  assert.ok(helpBox.y >= statsBox.y + statsBox.height, 'Mobile instructions must not overlap the inventory and cash HUD.');
  assert.equal(await mobilePage.locator('#desktop-help').isVisible(), false, 'Desktop instructions should not occupy the phone viewport.');
  assert.ok(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'The mobile game must not overflow horizontally.');
  await mobilePage.screenshot({ path: 'test-results/three-dimensional-sand-mobile.png' });
  await mobilePage.close();

assert.deepEqual(runtimeErrors, [], `Unexpected browser runtime errors: ${runtimeErrors.join(' | ')}`);
  console.log(JSON.stringify({
    status: 'passed',
    backend: render.backend,
    webgl: render.version,
    initialBloodGrains: initial.grainCount,
    initialThreeInstances: render.grainInstances,
    target,
    remainingBloodGrains: afterDig.grainCount,
    removed: afterDig.economy.removed,
    drawCalls: render.drawCalls,
    triangles: render.triangles,
    screenshots: [
      'test-results/three-dimensional-sand-before-dig.png',
      'test-results/three-dimensional-sand-after-dig.png',
      'test-results/three-dimensional-sand-mobile.png',
    ],
  }, null, 2));
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
