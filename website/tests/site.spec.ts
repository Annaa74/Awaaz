import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  { path: '', heading: 'Speak naturally.' },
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

test('mobile menu opens and navigates to the roadmap', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('');
  const summary = page.locator('.mobile-nav summary');
  await summary.click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Roadmap' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('One careful step');
});
