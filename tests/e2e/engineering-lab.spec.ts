import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('lab explains three deterministic lead journeys and works without JavaScript', async ({ page }) => {
  await page.goto('/');
  const lab = page.locator('#labs');
  const scenarios = lab.locator('details.lab__scenario');
  await expect(scenarios).toHaveCount(3);
  await expect(scenarios.nth(0).locator('summary')).toContainText('100/100 · Hot');
  await expect(scenarios.nth(0)).toContainText('Hot queue → Rep A');
  await expect(scenarios.nth(0)).toContainText('Proposed follow-up in 1 day');
  const warm = scenarios.nth(1).locator('summary');
  await expect(warm).toContainText('30/100 · Warm');
  await warm.focus();
  await warm.press('Enter');
  await expect(scenarios.nth(1)).toHaveAttribute('open', '');
  await expect(scenarios.nth(1)).toContainText('Warm queue → Rep B');
  await expect(scenarios.nth(1)).toContainText('Proposed follow-up in 2 days');
  const cold = scenarios.nth(2).locator('summary');
  await expect(cold).toContainText('0/100 · Cold');
  await cold.click();
  await expect(scenarios.nth(2)).toHaveAttribute('open', '');
  await expect(scenarios.nth(2)).toContainText('Cold queue → Rep C');
  await expect(scenarios.nth(2)).toContainText('Proposed follow-up in 3 days');
  await expect(lab.getByRole('link', { name: 'Inspect the prototype' })).toHaveAttribute(
    'href',
    '/work/lead-routing-prototype/',
  );
  await expect(lab.getByRole('link', { name: 'Discuss your lead workflow' })).toHaveAttribute('href', '#contact');
  await expect(lab.getByText('Simulation only', { exact: false })).toBeVisible();
});

test('lab fits a narrow viewport and its case-study link works', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/#labs');
  const lab = page.locator('#labs');
  await expect(lab.getByRole('heading', { name: 'From enquiry to action.' })).toBeVisible();
  const sizes = await lab.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth }));
  expect(sizes.scroll).toBeLessThanOrEqual(sizes.client + 1);
  await lab.getByRole('link', { name: 'Inspect the prototype' }).click();
  await expect(page).toHaveURL(/\/work\/lead-routing-prototype\/$/);
});
