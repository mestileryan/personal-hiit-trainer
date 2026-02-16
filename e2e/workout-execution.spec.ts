import { test, expect, Page } from '@playwright/test';
import { mockAudioContext } from './fixtures/audio-mock';
import { setConfig, MINIMAL_CONFIG, SHORT_CONFIG, WorkoutConfig } from './fixtures/workout-config';

async function setupWorkout(page: Page, config: WorkoutConfig = SHORT_CONFIG) {
  await page.goto('/');
  await setConfig(page, config);
  await page.goto('/execution');
}

// Advance clock in 1-second steps to let React process each tick
async function advanceSeconds(page: Page, seconds: number) {
  for (let i = 0; i < seconds; i++) {
    await page.clock.fastForward(1000);
  }
}

test.describe('Workout Execution', () => {
  test.beforeEach(async ({ page }) => {
    await mockAudioContext(page);
  });

  test('shows preparation phase initially', async ({ page }) => {
    await setupWorkout(page);
    await expect(page.getByText('Préparation')).toBeVisible();
    await expect(page.getByText('00:10')).toBeVisible();
  });

  test('timer counts down in preparation phase', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    await setupWorkout(page);

    await expect(page.getByText('00:10')).toBeVisible();
    await advanceSeconds(page, 2);
    await expect(page.getByText('00:08')).toBeVisible();
  });

  test('transitions from preparation to exercise phase', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    await setupWorkout(page, MINIMAL_CONFIG);

    await expect(page.getByText('Préparation')).toBeVisible();
    await advanceSeconds(page, 11);
    await expect(page.getByText('Exercice')).toBeVisible();
  });

  test('transitions from exercise to rest phase', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    // SHORT_CONFIG: exerciseTime=5, restTime=3, sets=1, movementsPerSet=2
    await setupWorkout(page, SHORT_CONFIG);

    // 10s prep + 5s exercise = 15s, advance 16s
    await advanceSeconds(page, 16);
    await expect(page.getByText('Repos')).toBeVisible();
  });

  test('transitions from rest back to exercise phase', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    await setupWorkout(page, SHORT_CONFIG);

    // 10s prep + 5s exercise + 3s rest = 18s, advance 19s
    await advanceSeconds(page, 19);
    await expect(page.getByText('Exercice')).toBeVisible();
  });

  test('reaches completed phase after full workout', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    // MINIMAL: 1 set, 1 movement, exerciseTime=3 => total = 10 + 3 + 0 = 13s
    await setupWorkout(page, MINIMAL_CONFIG);

    await advanceSeconds(page, 14);
    await expect(page.getByText('Terminé !')).toBeVisible();
    await expect(page.getByRole('button', { name: /Retour à la configuration/i })).toBeVisible();
  });

  test('pause button stops the timer', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    await setupWorkout(page);

    await advanceSeconds(page, 2);
    await expect(page.getByText('00:08')).toBeVisible();

    await page.getByRole('button', { name: /Pause/i }).click();
    await advanceSeconds(page, 3);
    // Timer should still be at 00:08
    await expect(page.getByText('00:08')).toBeVisible();
  });

  test('resume button restarts the timer after pause', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    await setupWorkout(page);

    await advanceSeconds(page, 2);
    await page.getByRole('button', { name: /Pause/i }).click();
    await page.getByRole('button', { name: /Reprendre/i }).click();
    await advanceSeconds(page, 2);
    await expect(page.getByText('00:06')).toBeVisible();
  });

  test('stop button navigates back to planning', async ({ page }) => {
    await setupWorkout(page);
    await page.getByTestId('stop-button').click();
    await expect(page).toHaveURL('/');
  });

  test('displays set and movement info during exercise', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    await setupWorkout(page, { exerciseTime: 5, restTime: 3, sets: 2, movementsPerSet: 3 });

    await advanceSeconds(page, 11);
    await expect(page.getByText(/Tours restants/)).toBeVisible();
    await expect(page.getByText(/Mouvement/)).toBeVisible();
  });

  test('total remaining time is displayed and decrements', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    // MINIMAL: total = 10 + 3 = 13s
    await setupWorkout(page, MINIMAL_CONFIG);

    await expect(page.getByText('Temps total restant')).toBeVisible();
    await advanceSeconds(page, 5);
    await expect(page.getByText('00:08')).toBeVisible();
  });

  test('completion return button navigates to planning', async ({ page }) => {
    await page.clock.install({ time: new Date('2024-01-01T00:00:00') });
    await setupWorkout(page, MINIMAL_CONFIG);

    await advanceSeconds(page, 14);
    await page.getByRole('button', { name: /Retour à la configuration/i }).click();
    await expect(page).toHaveURL('/');
  });
});
