import { expect, test } from '@playwright/test';

test('review controls enforce policy order and never execute external actions', async ({ page }) => {
  await page.goto('/playground/#review-gate');
  const gate = page.locator('#review-gate');
  const decision = gate.locator('[data-gate-decision]');
  const evidence = gate.getByLabel('Supporting evidence is available');
  const sensitive = gate.getByLabel('Input contains sensitive information');
  const external = gate.getByLabel('An external action is requested');
  const approved = gate.getByLabel('The human owner has approved the action');
  await expect(approved).toBeEnabled();
  await expect(decision).toHaveText('Hold for approval');
  await approved.check();
  await expect(decision).toHaveText('Eligible for action review');
  await evidence.uncheck();
  await expect(decision).toHaveText('Hold for evidence');
  await sensitive.check();
  await expect(decision).toHaveText('Redact first');
  await sensitive.uncheck();
  await evidence.check();
  await external.uncheck();
  await expect(decision).toHaveText('Ready for human review');
  await expect(gate).toContainText('No real action is executed.');
  await expect(page).toHaveURL(/\/playground\/#review-gate$/);
});

test('review gate fits a narrow screen and has a worked result without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  try {
    const page = await context.newPage();
    await page.goto('/playground/#review-gate');
    const gate = page.locator('#review-gate');
    await expect(gate.locator('[data-gate-decision]')).toHaveText('Hold for approval');
    await expect(gate.getByLabel('The human owner has approved the action')).toBeDisabled();
    await expect(gate.getByRole('list', { name: 'Policy order' })).toBeVisible();
    const overflow = await gate.evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  } finally {
    await context.close();
  }
});
