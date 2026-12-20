import { expect, test } from '@playwright/test';

test('M0: boot do renderer, loop de tempo fixo e overlay de debug', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__AVG1__ !== undefined);
  await page.waitForFunction(() => {
    const bridge = window.__AVG1__;
    if (bridge === undefined) {
      return false;
    }
    const state = bridge.snapshot();
    return state.fixedUpdates > 0 && state.drawCalls > 0;
  });

  const state = await page.evaluate(() => window.__AVG1__?.snapshot());
  expect(state?.milestone).toBe('M0');
  expect(state?.ready).toBe(true);
  expect(state?.drawCalls).toBeGreaterThan(0);
  expect(state?.triangles).toBeGreaterThan(0);
  expect(state?.fixedUpdates).toBeGreaterThan(0);

  const overlay = page.locator('#debug-overlay');
  await expect(overlay).toBeVisible();
  await expect(overlay).toContainText('draw calls');
  await expect(overlay).toContainText('fixed updates');
});
