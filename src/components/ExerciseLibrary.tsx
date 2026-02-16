'use client';

import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { EXERCISES, Exercise } from '../data/exercises';

interface SelectedExerciseVariant {
  exerciseId: string;
  variantIndex: number;
}

export default function ExerciseLibrary({ onClose }: { onClose: () => void }) {
  const [targetDifficulty, setTargetDifficulty] = useState(3);
  const [selectedVariants, setSelectedVariants] = useState<SelectedExerciseVariant[]>(
    EXERCISES.map(ex => ({ exerciseId: ex.id, variantIndex: 0 }))
  );

  const getVariantForDifficulty = (exercise: Exercise, targetDiff: number): number => {
    if (exercise.variants.length === 0) return 0;

    let closestIndex = 0;
    let closestDiff = Math.abs(exercise.variants[0].difficulty - targetDiff);

    for (let i = 1; i < exercise.variants.length; i++) {
      const diff = Math.abs(exercise.variants[i].difficulty - targetDiff);
      if (diff < closestDiff) {
        closestDiff = diff;
        closestIndex = i;
      }
    }
    return closestIndex;
  };

  const displayedExercises = useMemo(() => {
    return EXERCISES.map(exercise => {
      const variantIndex = getVariantForDifficulty(exercise, targetDifficulty);
      return {
        exercise,
        variantIndex,
        variant: exercise.variants[variantIndex],
      };
    });
  }, [targetDifficulty]);

  const averageDifficulty = useMemo(() => {
    return Math.round(
      displayedExercises.reduce((sum, ex) => sum + ex.variant.difficulty, 0) /
      displayedExercises.length
    );
  }, [displayedExercises]);

  const handleVariantChange = (exerciseId: string, delta: number) => {
    setSelectedVariants(prev =>
      prev.map(item =>
        item.exerciseId === exerciseId
          ? {
              ...item,
              variantIndex: Math.max(
                0,
                Math.min(
                  EXERCISES.find(e => e.id === exerciseId)!.variants.length - 1,
                  item.variantIndex + delta
                )
              ),
            }
          : item
      )
    );
  };

  const getIntensityColor = (ratio: number): string => {
    const percentage = (ratio - 1) / 9;
    const hue = 60 - (percentage * 60);
    return `hsl(${hue}, 100%, 50%)`;
  };

  const getIntensityLabel = (ratio: number): string => {
    if (ratio <= 3) return 'Musculation';
    if (ratio <= 6) return 'Équilibré';
    return 'Cardio';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="flex flex-col h-screen">
        <div className="bg-black bg-opacity-50 backdrop-blur-sm border-b border-gray-700 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-white">Bibliothèque d&apos;Exercices</h1>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
              >
                Retour
              </button>
            </div>

            <div className="flex items-center gap-4">
              <label className="text-white font-semibold">Difficulté cible:</label>
              <input
                type="range"
                min="1"
                max="5"
                value={targetDifficulty}
                onChange={(e) => setTargetDifficulty(Number(e.target.value))}
                className="w-48 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-blue-400">{targetDifficulty}</span>
                <span className="text-sm text-gray-400">Diff moyenne: <span className="text-green-400 font-semibold">{averageDifficulty}</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {displayedExercises.map(({ exercise, variantIndex }) => {
                const manualVariant = selectedVariants.find(s => s.exerciseId === exercise.id);
                const displayedVariant = exercise.variants[manualVariant?.variantIndex ?? variantIndex];

                return (
                  <div
                    key={exercise.id}
                    className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden hover:border-gray-600 transition-all"
                  >
                    {displayedVariant.image_url && (
                      <div className="h-48 bg-gray-700 overflow-hidden">
                        <img
                          src={displayedVariant.image_url}
                          alt={exercise.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="p-6">
                      <div className="mb-4">
                        <h3 className="text-2xl font-bold text-white mb-2">{exercise.name}</h3>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {exercise.tags.map(tag => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-semibold text-gray-400">Variante</span>
                          <span className="text-sm font-bold text-blue-400">{displayedVariant.level_name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => handleVariantChange(exercise.id, -1)}
                            className="p-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={!manualVariant || manualVariant.variantIndex === 0}
                          >
                            <ChevronUp size={16} />
                          </button>
                          <span className="text-xs text-gray-400">
                            {(manualVariant?.variantIndex ?? variantIndex) + 1} / {exercise.variants.length}
                          </span>
                          <button
                            onClick={() => handleVariantChange(exercise.id, 1)}
                            className="p-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={!manualVariant || manualVariant.variantIndex === exercise.variants.length - 1}
                          >
                            <ChevronDown size={16} />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-gray-300 mb-4">{displayedVariant.description}</p>

                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-semibold text-gray-400">Difficulté</span>
                          <span className="text-xs font-bold text-yellow-400">{displayedVariant.difficulty}/5</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-red-500 transition-all"
                            style={{
                              width: `${(displayedVariant.difficulty / 5) * 100}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-semibold text-gray-400">Intensité</span>
                          <span className="text-xs font-bold" style={{ color: getIntensityColor(displayedVariant.intensity_ratio) }}>
                            {getIntensityLabel(displayedVariant.intensity_ratio)}
                          </span>
                        </div>
                        <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${((displayedVariant.intensity_ratio - 1) / 9) * 100}%`,
                              background: `linear-gradient(to right, #FFEB3B, #F44336)`,
                            }}
                          />
                        </div>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs text-yellow-400">Musculation</span>
                          <span className="text-xs text-red-400">Cardio</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
