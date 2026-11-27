import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';

const baseUrl = 'http://127.0.0.1:4321/';
const astroCli = fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url));
const server = spawn(
  process.execPath,
  [astroCli, 'preview', '--host', '127.0.0.1', '--port', '4321'],
  {
    cwd: fileURLToPath(new URL('../', import.meta.url)),
    stdio: 'ignore',
  },
);
let chrome;

async function waitForPreview() {
  const deadline = Date.now() + 15_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null)
      throw new Error(`Astro preview exited with code ${server.exitCode}`);
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // Preview is still starting.
    }
    await delay(150);
  }
  throw new Error('Astro preview did not start within 15 seconds');
}

try {
  await waitForPreview();
  chrome = await launch({
    chromePath: process.env.CHROME_PATH ?? chromium.executablePath(),
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage'],
  });
  const result = await lighthouse(baseUrl, {
    port: chrome.port,
    onlyCategories: ['performance', 'accessibility'],
    formFactor: 'mobile',
    screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 2 },
    throttlingMethod: 'simulate',
  });
  const { categories, audits } = result.lhr;
  const performance = Math.round((categories.performance.score ?? 0) * 100);
  const accessibility = Math.round((categories.accessibility.score ?? 0) * 100);
  const metric = (id) => audits[id]?.displayValue ?? 'not reported';
  console.log(`Lighthouse ${result.lhr.lighthouseVersion} · mobile 390×844 · simulated throttling`);
  console.log(`Performance: ${performance}/100 · Accessibility: ${accessibility}/100`);
  console.log(
    `FCP ${metric('first-contentful-paint')} · LCP ${metric('largest-contentful-paint')} · CLS ${metric('cumulative-layout-shift')} · TBT ${metric('total-blocking-time')}`,
  );
  if (performance < 95 || accessibility < 95) {
    for (const audit of Object.values(audits)) {
      if (audit.score !== null && audit.score < 0.9) {
        console.log(`Audit ${audit.id}: ${audit.score} · ${audit.displayValue ?? audit.title}`);
      }
    }
    throw new Error('Lighthouse performance or accessibility score is below the 95-point target');
  }
} finally {
  if (chrome) chrome.kill();
  server.kill();
}
