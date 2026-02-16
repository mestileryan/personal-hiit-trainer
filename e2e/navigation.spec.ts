import { test, expect } from '@playwright/test';
import { mockAudioContext } from './fixtures/audio-mock';
import { setConfig, DEFAULT_CONFIG } from './fixtures/workout-config';

test.describe('Navigation', () => {
  test('home page displays config screen', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Configuration')).toBeVisible();
    await expect(page.getByRole('button', { name: /Commencer/i })).toBeVisible();
  });

  test('home -> execution via start button', async ({ page }) => {
    await mockAudioContext(page);
    await page.goto('/');
    await page.getByRole('button', { name: /Commencer/i }).click();
    await expect(page).toHaveURL('/execution');
  });

  test('execution -> home via back arrow', async ({ page }) => {
    await mockAudioContext(page);
    await page.goto('/');
    await setConfig(page, DEFAULT_CONFIG);
    await page.goto('/execution');
    await expect(page.getByText('Préparation')).toBeVisible();
    await page.locator('button').first().click();
    await expect(page).toHaveURL('/');
  });
});
