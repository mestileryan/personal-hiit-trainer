import { Page } from '@playwright/test';

export async function mockAudioContext(page: Page) {
  await page.addInitScript(() => {
    class MockAudioContext {
      currentTime = 0;
      destination = {};
      createOscillator() {
        return {
          connect: () => {},
          frequency: { value: 0 },
          type: 'sine',
          start: () => {},
          stop: () => {},
        };
      }
      createGain() {
        return {
          connect: () => {},
          gain: {
            value: 0,
            setValueAtTime: () => {},
            exponentialRampToValueAtTime: () => {},
          },
        };
      }
    }

    window.AudioContext = MockAudioContext as unknown as typeof AudioContext;
    (window as unknown as Record<string, unknown>).webkitAudioContext = MockAudioContext;
  });
}
