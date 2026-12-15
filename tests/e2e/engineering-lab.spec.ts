import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('homepage introduces the Systems Playground with a clear next step without JavaScript', async ({ page }) => {
  await page.goto('/');
  const lab = page.locator('#labs');
  await expect(lab.getByRole('heading', { name: 'Try the system, not just the story.' })).toBeVisible();
  await expect(lab).toContainText('no live CRM or messaging connection');
  await expect(lab.getByRole('link', { name: /Open the Systems Playground/ })).toHaveAttribute(
    'href',
    '/playground/',
  );
  await expect(lab.getByRole('link', { name: /Read the lead-routing case study/ })).toHaveAttribute(
    'href',
    '/work/lead-routing-prototype/',
  );
  await expect(lab.getByRole('heading', { name: 'Experiments beyond GTM' })).toBeVisible();
});

test('playground entry point fits a narrow viewport and opens the simulator', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/#labs');
  const lab = page.locator('#labs');
  await expect(lab.getByRole('heading', { name: 'Try the system, not just the story.' })).toBeVisible();
  const sizes = await lab.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth }));
  expect(sizes.scroll).toBeLessThanOrEqual(sizes.client + 1);
  await lab.getByRole('link', { name: /Open the Systems Playground/ }).click();
  await expect(page).toHaveURL(/\/playground\/$/);
});
