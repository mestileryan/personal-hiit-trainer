'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { WorkoutConfig, WorkoutState } from '../types';
import { calculateTotalTime, playBeep } from '../utils';

export function useWorkoutTimer(config: WorkoutConfig) {
  const [state, setState] = useState<WorkoutState>({
    phase: 'preparation',
    remainingTime: 10,
    currentSet: 1,
    currentMovement: 1,
    totalTimeRemaining: calculateTotalTime(config),
    isRunning: true,
  });

  const intervalRef = useRef<number | null>(null);
  const halfwayBeepRef = useRef<boolean>(false);

  useEffect(() => {
    if (state.isRunning && state.phase !== 'completed') {
      intervalRef.current = window.setInterval(() => {
        setState((prev) => {
          const newRemainingTime = prev.remainingTime - 1;
          const newTotalTime = prev.totalTimeRemaining - 1;

          if (newRemainingTime <= 3 && newRemainingTime >= 1) {
            playBeep(1, 1800);
          }

          if (
            prev.phase === 'exercise' &&
            !halfwayBeepRef.current &&
            newRemainingTime === Math.floor(config.exerciseTime / 2) &&
            newRemainingTime > 5
          ) {
            halfwayBeepRef.current = true;
            playBeep(1, 1800);
          }

          if (prev.phase !== 'exercise') {
            halfwayBeepRef.current = false;
          }

          if (newRemainingTime <= 0) {
            if (prev.phase === 'preparation') {
              playBeep(1, 1500);
              return {
                ...prev,
                phase: 'exercise' as const,
                remainingTime: config.exerciseTime,
                currentSet: 1,
                currentMovement: 1,
                totalTimeRemaining: newTotalTime,
              };
            }

            if (prev.phase === 'exercise') {
              playBeep(1, 1200);
              let newMovement = prev.currentMovement + 1;
              let newSet = prev.currentSet;

              if (newMovement > config.movementsPerSet) {
                newMovement = 1;
                newSet += 1;
              }

              if (newSet > config.sets) {
                playBeep(3, 1500);
                return {
                  ...prev,
                  phase: 'completed' as const,
                  remainingTime: 0,
                  currentSet: config.sets,
                  currentMovement: config.movementsPerSet,
                  totalTimeRemaining: 0,
                  isRunning: false,
                };
              }

              return {
                ...prev,
                phase: 'rest' as const,
                remainingTime: config.restTime,
                currentSet: newSet,
                currentMovement: newMovement,
                totalTimeRemaining: newTotalTime,
              };
            }

            if (prev.phase === 'rest') {
              playBeep(1, 1500);
              return {
                ...prev,
                phase: 'exercise' as const,
                remainingTime: config.exerciseTime,
                totalTimeRemaining: newTotalTime,
              };
            }
          }

          return {
            ...prev,
            remainingTime: newRemainingTime,
            totalTimeRemaining: newTotalTime,
          };
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, state.phase, config]);

  const togglePause = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  }, []);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, []);

  return { state, togglePause, stop };
}
