import { expect, test } from '@playwright/test';

test('demo website completes a qualification flow', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', {
      name: 'Serious dental treatment needs a faster first response.'
    })
  ).toBeVisible();

  await page.getByRole('button', { name: 'Open demo chat' }).click();
  await page.getByRole('button', { name: 'Dental implants' }).click();
  await page.getByRole('button', { name: 'As soon as possible' }).click();
  await page.getByRole('button', { name: 'Financing options' }).click();
  await page.getByRole('button', { name: 'This month' }).click();

  await page.getByLabel('Patient name').fill('Jordan Lee');
  await page.getByRole('button', { name: 'Send' }).click();

  await page.getByLabel('Patient contact').fill('jordan@example.com');
  await page.getByRole('button', { name: 'Send' }).click();

  await expect(page.getByText('Recommend: a 45-minute consult request')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Reserve Friday 11:30 am' })).toBeVisible();
});

