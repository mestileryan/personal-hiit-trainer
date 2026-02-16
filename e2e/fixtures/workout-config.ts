import { Page } from '@playwright/test';

export interface WorkoutConfig {
  exerciseTime: number;
  restTime: number;
  sets: number;
  movementsPerSet: number;
}

export const DEFAULT_CONFIG: WorkoutConfig = {
  exerciseTime: 30,
  restTime: 10,
  sets: 3,
  movementsPerSet: 4,
};

export const MINIMAL_CONFIG: WorkoutConfig = {
  exerciseTime: 3,
  restTime: 2,
  sets: 1,
  movementsPerSet: 1,
};

export const SHORT_CONFIG: WorkoutConfig = {
  exerciseTime: 5,
  restTime: 3,
  sets: 1,
  movementsPerSet: 2,
};

export async function setConfig(page: Page, config: WorkoutConfig) {
  await page.evaluate((cfg) => {
    localStorage.setItem('workoutConfig', JSON.stringify(cfg));
  }, config);
}

export async function clearConfig(page: Page) {
  await page.evaluate(() => localStorage.removeItem('workoutConfig'));
}

export async function getStoredConfig(page: Page): Promise<WorkoutConfig | null> {
  return page.evaluate(() => {
    const raw = localStorage.getItem('workoutConfig');
    return raw ? JSON.parse(raw) : null;
  });
}
