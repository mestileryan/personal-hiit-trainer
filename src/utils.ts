import { WorkoutConfig } from './types';

export const calculateTotalTime = (config: WorkoutConfig): number => {
  const totalMovements = config.sets * config.movementsPerSet;
  const totalExerciseTime = config.exerciseTime * totalMovements;
  const totalRestTime = config.restTime * (totalMovements - 1);
  return 10 + totalExerciseTime + totalRestTime;
};

export const saveConfig = (config: WorkoutConfig): void => {
  localStorage.setItem('workoutConfig', JSON.stringify(config));
};

export const loadConfig = (): WorkoutConfig | null => {
  const saved = localStorage.getItem('workoutConfig');
  return saved ? JSON.parse(saved) : null;
};

export const playBeep = (count: number = 1, frequency: number = 1200): void => {
  try {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();

    for (let i = 0; i < count; i++) {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      const startTime = audioContext.currentTime + (i * 0.25);
      oscillator.start(startTime);

      gainNode.gain.setValueAtTime(0.08, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);

      oscillator.stop(startTime + 0.15);
    }
  } catch (e) {
    console.error('Audio context error:', e);
  }
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
