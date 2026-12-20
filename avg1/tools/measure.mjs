import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4173';
const settleMs = Number(process.argv[3] ?? 3000);

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(url);
await page.waitForFunction(() => (window.__AVG1__?.snapshot().fixedUpdates ?? 0) > 60);
await page.waitForTimeout(settleMs);
const state = await page.evaluate(() => window.__AVG1__.snapshot());
const overlay = await page.locator('#debug-overlay').textContent();
console.log(JSON.stringify({ state, overlay }, null, 2));
await browser.close();
