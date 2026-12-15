import { expect, test } from '@playwright/test';

const URL = '/playground/';
const CANVAS = /lead-field-canvas/;

test('public playground is indexable, linked from navigation and included in the sitemap', async ({ page, request }) => {
  await page.goto(URL);
  await expect(page).toHaveTitle(/Systems Playground · Allam Ashraf/);
  await expect(page.getByRole('heading', { level: 1, name: 'Lead Operations Simulator' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Playground' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(await (await request.get('/sitemap-0.xml')).text()).toContain('https://allamashraf.dev/playground/');
});

test('keyboard: type, toggle and route with Enter; the decision is announced', async ({ page }) => {
  await page.goto(URL);
  const input = page.getByLabel('Enquiry message (Arabic or English)');
  await expect(input).toBeEnabled();
  await input.focus();
  await page.keyboard.type('Can I book a viewing? Payment in cash.');
  await expect(page.locator('[data-lf-score]')).toHaveText('50');
  await page.getByLabel('Budget confirmed').press('Space');
  await expect(page.locator('[data-lf-score]')).toHaveText('75');
  await input.press('Enter');
  await expect(page.locator('[data-lf-result]')).toHaveText(
    'Illustrative assignment Rep A · Hot · suggested follow-up in 1 day',
  );
  await expect(page.locator('[data-lf-live]')).toContainText(
    'Score 75 of 100, Hot. Illustrative assignment Rep A',
  );
  await expect(page.locator('[data-lf-stage]')).toHaveAttribute('data-hit', 'Hot');
  await page.getByRole('button', { name: /Run the simulation/ }).click();
  await expect(page.locator('[data-lf-result]')).toContainText('Rep B');
  await expect(page.locator('[data-rule="visit"] [data-rule-state]')).toHaveText('applied');
  await expect(page.locator('[data-rule="phone"] [data-rule-state]')).toHaveText('not applied');
  await expect(page.locator('#lf-phone-note')).toContainText('does not verify a phone number');
});

test('privacy: entered text is not sent, stored or added to the URL', async ({ page }) => {
  await page.goto(URL);
  await expect(page.getByLabel('Enquiry message (Arabic or English)')).toBeVisible();
  await expect(page.locator('[data-lf-stage]')).toHaveClass(/is-live/);
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.getByLabel('Enquiry message (Arabic or English)').fill('I need a viewing next week.');
  await page.getByLabel('Phone marked valid (assumed)').check();
  await page.getByRole('button', { name: /Run the simulation/ }).click();
  await page.waitForTimeout(300);
  expect(requests).toEqual([]);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, '']);
  expect(page.url()).toMatch(/\/playground\/$/);
  await expect(page.locator('form')).toHaveCount(0);
  await expect(page.locator('[data-claim="lf-privacy"]')).toBeVisible();
});

test.describe('desktop canvas', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('decorative particle layer loads lazily after the page has loaded', async ({ page }) => {
    const chunks: string[] = [];
    page.on('request', (request) => {
      if (CANVAS.test(request.url())) chunks.push(request.url());
    });
    await page.goto(URL);
    await expect(page.locator('[data-lf-stage]')).toHaveClass(/is-live/);
    expect(chunks).toHaveLength(1);
  });
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('static diagram, no canvas chunk, scorer works and no horizontal overflow', async ({ page }) => {
    const chunks: string[] = [];
    page.on('request', (request) => {
      if (CANVAS.test(request.url())) chunks.push(request.url());
    });
    await page.goto(URL);
    await page.waitForTimeout(1200);
    await page.getByRole('button', { name: 'Too short' }).click();
    await page.getByRole('button', { name: /Run the simulation/ }).click();
    await expect(page.locator('[data-lf-result]')).toContainText('Cold');
    expect(chunks).toEqual([]);
    await expect(page.locator('[data-lf-stage]')).not.toHaveClass(/is-live/);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
    ).toBeLessThanOrEqual(0);
  });
});

test.describe('reduced motion', () => {
  test.use({ viewport: { width: 1440, height: 900 }, contextOptions: { reducedMotion: 'reduce' } });

  test('no canvas is loaded; the static route highlight still works', async ({ page }) => {
    const chunks: string[] = [];
    page.on('request', (request) => {
      if (CANVAS.test(request.url())) chunks.push(request.url());
    });
    await page.goto(URL);
    await page.waitForTimeout(1200);
    await page.getByRole('button', { name: 'Arabic' }).click();
    await page.getByRole('button', { name: /Run the simulation/ }).click();
    await expect(page.locator('[data-lf-stage]')).toHaveAttribute('data-hit', 'Hot');
    expect(chunks).toEqual([]);
  });
});

test.describe('no JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('rules and a worked example remain available without dead inputs', async ({ page }) => {
    await page.goto(URL);
    await expect(page.locator('[data-lf-message]')).toBeVisible();
    await expect(page.locator('[data-lf-message]')).toBeDisabled();
    await expect(page.locator('[data-lf-route]')).toBeDisabled();
    await expect(page.locator('[data-lf-example]').first()).toBeDisabled();
    await expect(page.locator('[data-lf-nojs]')).toBeVisible();
    await expect(page.locator('[data-lf-nojs]')).toContainText('65 / 100 · Hot');
    await expect(page.locator('[data-rule]')).toHaveCount(6);
  });
});

test('the next step connects to a real contact path and the documented prototype', async ({ page }) => {
  await page.goto(URL);
  await expect(page.getByRole('link', { name: /Discuss your lead workflow/ })).toHaveAttribute('href', '/#contact');
  await expect(page.getByRole('link', { name: /Read the prototype case study/ })).toHaveAttribute(
    'href',
    '/work/lead-routing-prototype/',
  );
});
