import { expect, test } from '@playwright/test';

test('widget launcher opens the panel and shows qualification CTA', async ({
  page
}) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Open chat' }).click();

  await expect(
    page.getByText('Ask about treatment fit, urgency, insurance, or booking.')
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Start qualification' })
  ).toBeVisible();
});

