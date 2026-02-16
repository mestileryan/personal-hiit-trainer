'use client';

import { Pause, Play, Square, ArrowLeft } from 'lucide-react';
import { WorkoutConfig, WorkoutPhase } from '../types';
import { formatTime } from '../utils';
import { useWorkoutTimer } from '../hooks/useWorkoutTimer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const PHASE_META: Record<WorkoutPhase, { label: string; gradient: string }> = {
  preparation: { label: 'Préparation', gradient: 'from-yellow-400 to-orange-500' },
  exercise:    { label: 'Exercice',    gradient: 'from-green-400 to-green-600' },
  rest:        { label: 'Repos',       gradient: 'from-blue-400 to-blue-600' },
  completed:   { label: 'Terminé !',   gradient: 'from-gray-400 to-gray-600' },
};

interface WorkoutScreenProps {
  config: WorkoutConfig;
  onExit: () => void;
}

export default function WorkoutScreen({ config, onExit }: WorkoutScreenProps) {
  const { state, togglePause, stop } = useWorkoutTimer(config);
  const { label, gradient } = PHASE_META[state.phase];

  const handleStop = () => {
    stop();
    onExit();
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-4 transition-all duration-500`}>
      <Card className="w-full max-w-lg bg-white shadow-2xl border-0 rounded-3xl text-gray-900">
        <CardContent className="p-8">
          <div className="flex justify-between items-center mb-8">
            <Button variant="ghost" size="icon" onClick={handleStop} className="text-gray-600 hover:text-gray-900 hover:bg-gray-100">
              <ArrowLeft size={28} />
            </Button>
            <h2 className="text-2xl font-bold text-gray-800">{label}</h2>
            <div className="w-9" />
          </div>

          <div className="text-center mb-8">
            <div className="text-8xl font-bold text-gray-800 mb-4 tabular-nums">
              {formatTime(state.remainingTime)}
            </div>

            {(state.phase === 'exercise' || state.phase === 'rest') && (
              <div className="text-xl text-gray-600">
                Tours restants <span className="font-bold">{config.sets - state.currentSet + 1}</span> - Mouvement <span className="font-bold">{state.currentMovement}</span>
              </div>
            )}
          </div>

          <Card className="mb-8 bg-gray-100 border-0">
            <CardContent className="pt-4 pb-4">
              <p className="text-sm text-gray-500 mb-1 text-center">Temps total restant</p>
              <p className="text-3xl font-bold text-gray-800 text-center tabular-nums">
                {formatTime(state.totalTimeRemaining)}
              </p>
            </CardContent>
          </Card>

          {state.phase !== 'completed' ? (
            <div className="flex gap-4">
              <Button onClick={togglePause} size="lg" className="flex-1 py-6 text-base bg-blue-600 hover:bg-blue-700 text-white">
                {state.isRunning ? (
                  <>
                    <Pause size={20} />
                    Pause
                  </>
                ) : (
                  <>
                    <Play size={20} />
                    Reprendre
                  </>
                )}
              </Button>
              <Button
                size="lg"
                className="py-6 bg-red-600 hover:bg-red-700 text-white"
                onClick={handleStop}
                data-testid="stop-button"
              >
                <Square size={20} />
              </Button>
            </div>
          ) : (
            <Button onClick={handleStop} size="lg" className="w-full py-6 text-base bg-gray-800 hover:bg-gray-900 text-white">
              Retour à la configuration
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
