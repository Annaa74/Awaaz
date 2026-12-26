import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  { path: '', heading: 'A voice that knows your way.' },
  { path: 'experience/', heading: 'A conversation that' },
  { path: 'features/', heading: 'An assistant should' },
  { path: 'languages/', heading: 'Made for the way' },
  { path: 'technology/', heading: 'Keep the phone' },
  { path: 'about/', heading: 'A more human way' },
  { path: 'roadmap/', heading: 'One careful step' },
];

test('all seven routes render with one clear page heading and pass axe checks', async ({ page }) => {
  const issues = [];
  for (const route of routes) {
    await page.goto(route.path);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(route.heading);
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    issues.push(...results.violations.map(({ id, impact, nodes }) => ({ route: route.path || '/', id, impact, nodes: nodes.map(({ target }) => target) })));
  }
  expect(issues).toEqual([]);
});

test('Call Betu concept advances and never claims to make a call', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('heading', { name: '“Hey Awaaz”' })).toBeVisible();
  await page.getByRole('button', { name: 'Explore next step' }).click();
  await expect(page.getByRole('heading', { name: '“Betu ko call kar do”' })).toBeVisible();
  await page.getByRole('button', { name: 'Step 6: Respond' }).click();
  await expect(page.getByText('Demo only · no call was placed')).toBeVisible();
  await expect(page.getByText(/does not access your microphone or contacts and cannot place a call/)).toBeVisible();
});

test('about page carries the Awaaz brand promise', async ({ page }) => {
  await page.goto('about/');
  await expect(page.getByText('Technology that listens. Intelligence that understands. A voice that feels familiar.')).toBeVisible();
});

test('current status section uses the supplied image, not the footer', async ({ page }) => {
  await page.goto('');
  const currentStatus = page.locator('.fonting-roadmap-section');
  const statusBackground = await currentStatus.evaluate((element) => getComputedStyle(element).backgroundImage);
  expect(statusBackground).toContain('awaaz-footer-background.jpeg');
  const footerBackground = await page.locator('.site-footer').evaluate((element) => getComputedStyle(element).backgroundImage);
  expect(footerBackground).toBe('none');
  const response = await page.request.head('http://127.0.0.1:4173/Awaaz/media/awaaz-footer-background.jpeg');
  expect(response.ok()).toBeTruthy();
});

test('home presents project status with clearly labeled app mockups', async ({ page }) => {
  await page.goto('');
  const status = page.locator('.fonting-roadmap-section');
  await expect(status.getByRole('heading', { name: 'A working assistant, built one milestone at a time.' })).toBeVisible();
  await expect(status.getByText('Three UI tests')).toBeVisible();
  await expect(status.getByText('Illustrative UI mockups · not app screenshots')).toBeVisible();
  await expect(status.locator('.app-phone')).toHaveCount(3);
  await expect(status.getByRole('link', { name: 'Android emulator CI' })).toHaveAttribute('href', 'https://github.com/Annaa74/Awaaz/actions/runs/51619221742');
});

test('mobile status mockups scroll within the page width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('');
  const status = page.locator('.fonting-roadmap-section');
  await status.scrollIntoViewIfNeeded();
  await expect(status.getByText('Illustrative UI mockups · not app screenshots')).toBeVisible();
  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(390);
});

test('mobile header stays minimal and its primary action opens the experience', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden();
  await expect(page.locator('.mobile-nav')).toBeHidden();
  await page.getByRole('link', { name: 'Explore', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('A conversation that');
});
