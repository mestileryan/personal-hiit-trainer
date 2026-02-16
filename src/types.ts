export interface WorkoutConfig {
  exerciseTime: number;
  restTime: number;
  sets: number;
  movementsPerSet: number;
}

export type WorkoutPhase = 'preparation' | 'exercise' | 'rest' | 'completed';

export interface WorkoutState {
  phase: WorkoutPhase;
  remainingTime: number;
  currentSet: number;
  currentMovement: number;
  totalTimeRemaining: number;
  isRunning: boolean;
}
