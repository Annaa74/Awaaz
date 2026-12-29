import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

test.use({ video: 'on' });

test('captures desktop, mobile, and illustrative interaction @capture', async ({ page }) => {
  const captureDir = resolve(process.cwd(), '../evaluation/demo');
  await mkdir(captureDir, { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('A voice that knows your way.');
  await page.screenshot({ path: resolve(captureDir, 'home-desktop.png'), fullPage: true, animations: 'disabled' });
  for (let stage = 1; stage < 6; stage += 1) {
    await page.getByRole('button', { name: 'Explore next step' }).click();
  }
  await expect(page.getByRole('heading', { name: '“I’ll tell you what happened.”' })).toBeVisible();
  await expect(page.getByText(/Demo only · no call was placed/)).toBeVisible();
  await expect(page.getByText(/cannot place a call/)).toBeVisible();
  await page.locator('.demo-card').screenshot({ path: resolve(captureDir, 'call-betu-demo.png'), animations: 'disabled' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: resolve(captureDir, 'home-mobile.png'), fullPage: true, animations: 'disabled' });
  const video = page.video();
  await page.context().close();
  if (video) await video.saveAs(resolve(captureDir, 'interaction-demo.webm'));
});
