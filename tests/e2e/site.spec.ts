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
  await expect(page.getByRole('link', { name: 'Seal', exact: true }).first()).toHaveAttribute(
    'href',
    '/projects/seal/',
  );
});

test('homepage and nested pages have no automated WCAG A/AA violations', async ({ page }) => {
  test.setTimeout(180_000);
  for (const route of [
    '/',
    '/projects/',
    '/projects/k18/',
    '/projects/relay/',
    '/projects/seal/',
    '/docs/',
    '/docs/k18/',
    '/docs/relay/',
    '/docs/seal/',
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
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const navbarMark = page.locator('.wordmark-mark');
  await expect(navbarMark).toHaveCSS('filter', 'brightness(0) invert(1)');
  await page.getByText('Theme', { exact: true }).click();
  await page.getByRole('radio', { name: 'Dark' }).check();
  await expect(page.locator('html')).toHaveCSS('--bg', '#0a0a0a');
  await page.getByRole('radio', { name: 'Light' }).check();
  await expect(page.locator('html')).toHaveCSS('--bg', '#fafafa');
  await expect(navbarMark).toHaveCSS('filter', 'none');
  await page.getByRole('radio', { name: 'System' }).check();
  await expect(navbarMark).toHaveCSS('filter', 'brightness(0) invert(1)');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(navbarMark).toHaveCSS('filter', 'none');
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
  const transitionDurations = await page
    .locator('.project-row')
    .first()
    .evaluate((element) =>
      getComputedStyle(element)
        .transitionDuration.split(',')
        .map((value) => {
          const duration = Number.parseFloat(value);
          return value.trim().endsWith('ms') ? duration / 1000 : duration;
        }),
    );
  expect(Math.max(...transitionDurations)).toBeLessThanOrEqual(0.00001);
});

test('project rows and the primary action animate gently on hover', async ({ page }, testInfo) => {
  test.skip(
    testInfo.project.name === 'mobile-chromium',
    'Hover styles are checked on pointer devices.',
  );
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const row = page.locator('.project-row').first();
  await row.hover();
  await expect(row).toHaveCSS('background-color', 'rgb(17, 17, 17)');
  await expect(row).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -1)');
  const action = page.getByRole('link', { name: /explore projects/i });
  await action.hover();
  await expect(action).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -1)');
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
