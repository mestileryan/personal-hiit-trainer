'use client';

import { useState, useEffect } from 'react';
import { Play, BookOpen } from 'lucide-react';
import { WorkoutConfig } from '../types';
import { calculateTotalTime, formatTime, loadConfig, saveConfig } from '../utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const FIELDS: { key: keyof WorkoutConfig; label: string }[] = [
  { key: 'exerciseTime', label: "Temps d'exercice (secondes)" },
  { key: 'restTime',     label: 'Temps de repos (secondes)' },
  { key: 'sets',         label: 'Nombre de tours' },
  { key: 'movementsPerSet', label: 'Mouvements par tour' },
];

const DEFAULT_CONFIG: WorkoutConfig = {
  exerciseTime: 30,
  restTime: 10,
  sets: 3,
  movementsPerSet: 4,
};

interface ConfigScreenProps {
  onStart: (config: WorkoutConfig) => void;
  onNavigateToLibrary: () => void;
}

export default function ConfigScreen({ onStart, onNavigateToLibrary }: ConfigScreenProps) {
  const [config, setConfig] = useState<WorkoutConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    const saved = loadConfig();
    if (saved) setConfig(saved);
  }, []);

  const totalTime = calculateTotalTime(config);

  const handleStart = () => {
    saveConfig(config);
    onStart(config);
  };

  const updateField = (key: keyof WorkoutConfig, value: number) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl bg-white text-gray-900 border-0">
        <CardHeader>
          <CardTitle className="text-3xl text-center text-gray-900">Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {FIELDS.map(({ key, label }) => (
            <div key={key} className="space-y-2">
              <Label className="text-gray-700">{label}</Label>
              <Input
                type="number"
                min="1"
                value={config[key]}
                onChange={(e) => updateField(key, Number(e.target.value))}
                className="h-12 text-lg text-gray-900 bg-white border-gray-300"
              />
            </div>
          ))}

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-4 pb-4">
              <p className="text-sm text-gray-500 mb-1">Temps total</p>
              <p className="text-3xl font-bold text-blue-600">{formatTime(totalTime)}</p>
            </CardContent>
          </Card>

          <Button onClick={handleStart} size="lg" className="w-full py-6 text-base bg-blue-600 hover:bg-blue-700 text-white">
            <Play size={20} />
            Commencer l&apos;entraînement
          </Button>

          <Button onClick={onNavigateToLibrary} variant="secondary" size="lg" className="w-full py-6 text-base bg-gray-100 hover:bg-gray-200 text-gray-800">
            <BookOpen size={20} />
            Bibliothèque d&apos;exercices
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
