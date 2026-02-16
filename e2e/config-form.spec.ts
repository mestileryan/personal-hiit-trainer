import { test, expect } from '@playwright/test';
import { clearConfig, getStoredConfig } from './fixtures/workout-config';

test.describe('Configuration Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearConfig(page);
    await page.reload();
  });

  test('displays default values on fresh load', async ({ page }) => {
    const inputs = page.locator('input[type="number"]');
    await expect(inputs.nth(0)).toHaveValue('30');
    await expect(inputs.nth(1)).toHaveValue('10');
    await expect(inputs.nth(2)).toHaveValue('3');
    await expect(inputs.nth(3)).toHaveValue('4');
  });

  test('displays correct default total time (08:00)', async ({ page }) => {
    // 10 + 30*3*4 + 10*(12-1) = 10 + 360 + 110 = 480s = 08:00
    await expect(page.getByText('08:00')).toBeVisible();
  });

  test('total time updates when exerciseTime changes', async ({ page }) => {
    await page.locator('input[type="number"]').nth(0).fill('45');
    // 10 + 45*3*4 + 10*(12-1) = 10 + 540 + 110 = 660s = 11:00
    await expect(page.getByText('11:00')).toBeVisible();
  });

  test('total time updates when restTime changes', async ({ page }) => {
    await page.locator('input[type="number"]').nth(1).fill('20');
    // 10 + 30*3*4 + 20*(12-1) = 10 + 360 + 220 = 590s = 09:50
    await expect(page.getByText('09:50')).toBeVisible();
  });

  test('total time updates when sets changes', async ({ page }) => {
    await page.locator('input[type="number"]').nth(2).fill('5');
    // 10 + 30*5*4 + 10*(20-1) = 10 + 600 + 190 = 800s = 13:20
    await expect(page.getByText('13:20')).toBeVisible();
  });

  test('total time updates when movementsPerSet changes', async ({ page }) => {
    await page.locator('input[type="number"]').nth(3).fill('6');
    // 10 + 30*3*6 + 10*(18-1) = 10 + 540 + 170 = 720s = 12:00
    await expect(page.getByText('12:00')).toBeVisible();
  });

  test('saves default config to localStorage on start', async ({ page }) => {
    await page.getByRole('button', { name: /Commencer/i }).click();
    const config = await getStoredConfig(page);
    expect(config).toEqual({
      exerciseTime: 30,
      restTime: 10,
      sets: 3,
      movementsPerSet: 4,
    });
  });

  test('saves custom config to localStorage on start', async ({ page }) => {
    const inputs = page.locator('input[type="number"]');
    await inputs.nth(0).fill('45');
    await inputs.nth(1).fill('15');
    await inputs.nth(2).fill('5');
    await inputs.nth(3).fill('3');
    await page.getByRole('button', { name: /Commencer/i }).click();
    const config = await getStoredConfig(page);
    expect(config).toEqual({
      exerciseTime: 45,
      restTime: 15,
      sets: 5,
      movementsPerSet: 3,
    });
  });

  test('loads previously saved config from localStorage', async ({ page }) => {
    const customConfig = { exerciseTime: 45, restTime: 15, sets: 5, movementsPerSet: 6 };
    await page.evaluate((cfg) => {
      localStorage.setItem('workoutConfig', JSON.stringify(cfg));
    }, customConfig);
    await page.reload();
    const inputs = page.locator('input[type="number"]');
    await expect(inputs.nth(0)).toHaveValue('45');
    await expect(inputs.nth(1)).toHaveValue('15');
    await expect(inputs.nth(2)).toHaveValue('5');
    await expect(inputs.nth(3)).toHaveValue('6');
  });
});
