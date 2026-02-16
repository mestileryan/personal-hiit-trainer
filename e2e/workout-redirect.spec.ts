import { test, expect } from '@playwright/test';
import { mockAudioContext } from './fixtures/audio-mock';
import { DEFAULT_CONFIG } from './fixtures/workout-config';

test.describe('Execution Redirect Guard', () => {
  test('redirects to / when no config in localStorage', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.goto('/execution');
    await expect(page).toHaveURL('/');
  });

  test('stays on /execution when config exists in localStorage', async ({ page }) => {
    await mockAudioContext(page);
    await page.goto('/');
    await page.evaluate((cfg) => {
      localStorage.setItem('workoutConfig', JSON.stringify(cfg));
    }, DEFAULT_CONFIG);
    await page.goto('/execution');
    await expect(page).toHaveURL('/execution');
    await expect(page.getByText('Préparation')).toBeVisible();
  });
});
