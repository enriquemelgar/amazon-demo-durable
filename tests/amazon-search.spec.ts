import { test, expect } from '@playwright/test';

test('finds an item after searching by name', async ({ page }) => {
  const itemName = process.env.ITEM_NAME ?? 'wireless mouse';

  await page.goto('/');

  const dismissLocationPrompt = page.getByRole('button', { name: 'Dismiss' });
  if (await dismissLocationPrompt.isVisible()) {
    await dismissLocationPrompt.click();
  }

  await page.locator('#twotabsearchtextbox').fill(itemName);
  await page.locator('#nav-search-submit-button').click();

  const firstResult = page.locator('[data-component-type="s-search-result"]').first();
  await expect(firstResult).toBeVisible();
  const firstItemLink = firstResult.getByRole('links').first();
  await expect(firstItemLink).toBeVisible();
  await expect(firstItemLink).toHaveAttribute('href', /\/(dp|sspa)\//);
});
