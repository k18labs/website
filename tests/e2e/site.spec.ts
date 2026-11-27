import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('homepage provides the project overview and valid navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /minimal by design/i })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Projects' }).first()).toHaveAttribute(
    'href',
    '/projects/',
  );
  await expect(page.getByRole('link', { name: 'k18', exact: true })).toHaveAttribute(
    'href',
    '/projects/k18/',
  );
  await expect(page.getByRole('link', { name: 'Relay' }).first()).toHaveAttribute(
    'href',
    '/projects/relay/',
  );
});

test('homepage and nested pages have no automated WCAG A/AA violations', async ({ page }) => {
  test.setTimeout(90_000);
  for (const route of [
    '/',
    '/projects/',
    '/projects/k18/',
    '/projects/relay/',
    '/docs/',
    '/docs/k18/',
    '/docs/relay/',
    '/security/',
    '/security/advisories/',
    '/security/disclosure/',
    '/security/credits/',
    '/research/',
    '/about/',
    '/contribute/',
    '/privacy/',
    '/license/',
  ]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
      .analyze();
    expect(
      results.violations,
      `${route}: ${results.violations.map(({ id, help }) => `${id}: ${help}`).join('; ')}`,
    ).toEqual([]);
  }
  await page.goto('/');
  await page.getByText('Theme', { exact: true }).click();
  await page.getByRole('radio', { name: 'Light' }).check();
  const lightResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
    .analyze();
  expect(lightResults.violations, 'light theme').toEqual([]);
});

test('ordinary navigation makes no third-party requests', async ({ page }) => {
  const thirdParty: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.origin !== 'http://127.0.0.1:4321') thirdParty.push(url.origin);
  });
  await page.goto('/');
  await page.getByRole('link', { name: 'Projects' }).first().click();
  await page.getByRole('link', { name: 'k18', exact: true }).click();
  expect(thirdParty).toEqual([]);
});

test('theme control switches between dark, light, and system modes', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Theme', { exact: true }).click();
  await page.getByRole('radio', { name: 'Dark' }).check();
  await expect(page.locator('html')).toHaveCSS('--bg', '#0a0a0a');
  await page.getByRole('radio', { name: 'Light' }).check();
  await expect(page.locator('html')).toHaveCSS('--bg', '#fafafa');
  await page.getByRole('radio', { name: 'System' }).check();
});

test('skip link is first in the keyboard order and visibly focused', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});

test('reduced-motion preference disables smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const behavior = await page
    .locator('html')
    .evaluate((element) => getComputedStyle(element).scrollBehavior);
  expect(behavior).toBe('auto');
});

test('mobile content fits the viewport without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const dimensions = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test('content and navigation render with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /minimal by design/i })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Projects' }).first()).toBeVisible();
  await context.close();
});
