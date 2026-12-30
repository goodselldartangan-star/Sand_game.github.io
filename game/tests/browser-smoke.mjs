import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const baseUrl = 'http://127.0.0.1:8000';
const server = spawn('python3', ['-m', 'http.server', '8000', '--bind', '127.0.0.1'], { cwd: process.cwd(), stdio: 'ignore' });
let browser;

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt++) {
    try { const response = await fetch(baseUrl); if (response.ok) return; } catch {}
    await delay(250);
  }
  throw new Error('The local game server did not start.');
}
async function waitForWorld(page) {
  await page.waitForFunction(() => {
    const api = window.__SAND_REMOVE_TEST__;
    return api && (api.getSnapshot().ready || document.querySelector('#loading-detail')?.classList.contains('error'));
  }, null, { timeout: 90000 });
  const snapshot = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(snapshot.ready, true, 'Blood WebAssembly and the Three.js beach must finish booting.');
  return snapshot;
}

try {
  await waitForServer();
  browser = await chromium.launch({ headless: true, args: ['--enable-webgl','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.route('**/favicon.ico', route => route.fulfill({ status: 204, body: '' }));
  const runtimeErrors = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') runtimeErrors.push(message.text()); });
  const response = await page.goto(baseUrl + '/?test=1', { waitUntil: 'domcontentloaded' });
  assert.equal(response?.status(), 200);
  const initial = await waitForWorld(page);
  const dimensions = { width: 144, height: 64, depth: 216, cellSize: 0.045, seed: 17031 };
  assert.deepEqual(initial.worldDimensions, dimensions);
  assert.ok(initial.grainCount > 1000);
  assert.equal(initial.nearBuyer, false, 'The buyer should be a destination, not an immediate spawn interaction.');
  assert.equal(await page.locator('#bag').innerText(), '0 / 1 grain');
  assert.equal(await page.locator('#desktop-help').isVisible(), true);

  const render = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getRenderSnapshot());
  assert.equal(render.backend, 'WebGL');
  assert.match(render.version, /WebGL/i);
  assert.equal(render.materialUsesMissingVertexColors, false);
  assert.ok(render.firstGrainColor && render.firstGrainColor[0] > 0.5 && render.firstGrainColor[1] > 0.3);
  assert.ok(render.drawCalls > 0 && render.triangles > 0);
  assert.ok(render.grainInstances < initial.grainCount * 0.9, 'Hidden interior grains must not be submitted to the GPU.');
  assert.equal(render.firstPersonHandVisible, true, 'The bare hand must be visible in first person.');
  assert.ok(render.viewModelScale >= 0.75 && render.viewModelScale <= 0.9, 'The hand should not dominate the view.');
  assert.equal(render.buyerLabelVisible, true, 'The Field Buyer should have its readable sign.');
  assert.equal(render.firstPersonShovelVisible, false, 'The shovel must not be equipped at the start.');
  assert.equal(render.heldGrainVisible, false, 'The starting hand must be empty.');
  assert.equal(render.oceanSurfaceVisible, true, 'The beach must have an ocean surface.');
  assert.equal(render.shorelineVisible, true, 'The ocean edge must include foam/shoreline cues.');
  assert.equal(render.beachTextureVisible, true, 'The dry beach should have surface texture.');
  assert.equal(render.viewModelAttached, true, 'Hands/tools must follow the first-person camera.');
  assert.equal(render.lastSyncCells, dimensions.width * dimensions.height * dimensions.depth);

  await page.evaluate(() => window.__SAND_REMOVE_TEST__.aimAtFirstGrain());
  const target = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getAimTarget());
  assert.ok(target && Number.isInteger(target.x) && Number.isInteger(target.y) && Number.isInteger(target.z));
  await mkdir('test-results', { recursive: true });
  await page.screenshot({ path: 'test-results/alpha-0-5-beach-before-dig.png' });

  await page.evaluate(() => window.__SAND_REMOVE_TEST__.performDig());
  let afterDig = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(afterDig.economy.grains, 1);
  assert.equal(afterDig.economy.removed, 1);
  assert.equal(afterDig.grainCount, initial.grainCount - 1);
  assert.equal(afterDig.render.heldGrainVisible, true, 'The collected grain should appear in the hand.');
  assert.ok(afterDig.render.heldGrainScale > 0.015, 'The held grain should be large enough to see.');
  assert.ok(afterDig.render.lastSyncCells < dimensions.width * dimensions.height * dimensions.depth / 10, 'A scoop should only update a small local region.');
  assert.equal(await page.locator('#bag').innerText(), '1 / 1 grain');
  assert.equal(await page.locator('#total').innerText(), '1 grain');
  await page.screenshot({ path: 'test-results/alpha-0-5-beach-grain-in-hand.png' });

  await page.evaluate(() => window.__SAND_REMOVE_TEST__.teleportToBuyer());
  await page.keyboard.press('e');
  assert.equal(await page.locator('#shop').isVisible(), true, 'E should open the buyer when in range.');
  await page.locator('#sell').click();
  assert.equal(await page.locator('#cash').innerText(), '$1');
  await page.evaluate(() => window.__SAND_REMOVE_TEST__.openShop());
  await page.locator('#upgrade').click();
  assert.ok((await page.locator('#bag').innerText()).startsWith('0 / 5'));
  await page.locator('#close').click();

  for (let scoop = 0; scoop < 5; scoop++) {
    await page.evaluate(() => { window.__SAND_REMOVE_TEST__.aimAtFirstGrain(); window.__SAND_REMOVE_TEST__.performDig(); });
  }
  const fullBag = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(fullBag.economy.grains, 5);
  await page.evaluate(() => window.__SAND_REMOVE_TEST__.teleportToBuyer());
  await page.keyboard.press('e');
  await page.locator('#sell').click();
  assert.equal(await page.locator('#cash').innerText(), '$5');
  await page.evaluate(() => window.__SAND_REMOVE_TEST__.openShop());
  await page.locator('#shovel').click();
  const shovelState = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(shovelState.economy.tool_level, 1);
  assert.equal(shovelState.render.firstPersonShovelVisible, true);
  await page.screenshot({ path: 'test-results/alpha-0-5-shovel-equipped.png' });
  await page.locator('#close').click();
  await page.evaluate(() => { window.__SAND_REMOVE_TEST__.aimAtFirstGrain(); window.__SAND_REMOVE_TEST__.performDig(); });
  const shovelDig = await page.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(shovelDig.economy.grains, 2);
  assert.equal(shovelDig.economy.removed, 8);

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const mobile = await mobileContext.newPage();
  mobile.on('pageerror', error => runtimeErrors.push('mobile: ' + error.message));
  mobile.on('console', message => { if (message.type() === 'error') runtimeErrors.push('mobile: ' + message.text()); });
  await mobile.goto(baseUrl + '/?test=1', { waitUntil: 'domcontentloaded' });
  const mobileInitial = await waitForWorld(mobile);
  assert.equal(mobileInitial.nearBuyer, false);
  assert.equal(await mobile.locator('#pad').isVisible(), true);
  assert.equal(await mobile.locator('#sprint').isVisible(), true);
  assert.equal(await mobile.locator('#dig').isVisible(), true);
  assert.equal(await mobile.locator('#mobile-help').isVisible(), true);
  assert.equal(await mobile.locator('#desktop-help').isVisible(), false);
  await mobile.locator('#dig').dispatchEvent('pointerdown', { pointerId: 17, pointerType: 'touch', button: 0 });
  await mobile.waitForTimeout(80);
  await mobile.locator('#dig').dispatchEvent('pointerup', { pointerId: 17, pointerType: 'touch', button: 0 });
  const mobileAfterDig = await mobile.evaluate(() => window.__SAND_REMOVE_TEST__.getSnapshot());
  assert.equal(mobileAfterDig.economy.grains, 1);
  assert.equal(mobileAfterDig.render.heldGrainVisible, true);
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await mobile.screenshot({ path: 'test-results/alpha-0-5-mobile-beach.png' });

  assert.deepEqual(runtimeErrors, [], 'Browser runtime errors: ' + runtimeErrors.join(' | '));
  console.log(JSON.stringify({ status: 'passed', backend: render.backend, webgl: render.version, initialGrains: initial.grainCount, target, visibleHand: render.firstPersonHandVisible, visibleOcean: render.oceanSurfaceVisible, buyerInitiallyNearby: initial.nearBuyer, cellsUpdatedOnDig: afterDig.render.lastSyncCells, totalCells: dimensions.width * dimensions.height * dimensions.depth, shovelEquipped: shovelState.render.firstPersonShovelVisible, shovelYield: shovelDig.economy.grains, mobileGrainsAfterScoop: mobileAfterDig.economy.grains, screenshots: ['test-results/alpha-0-5-beach-before-dig.png','test-results/alpha-0-5-beach-grain-in-hand.png','test-results/alpha-0-5-shovel-equipped.png','test-results/alpha-0-5-mobile-beach.png'] }, null, 2));
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
