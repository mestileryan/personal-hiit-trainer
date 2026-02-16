'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { WorkoutConfig } from '../types';
import { saveConfig } from '../utils';
import ConfigScreen from '../components/ConfigScreen';
import ExerciseLibrary from '../components/ExerciseLibrary';

export default function Home() {
  const router = useRouter();
  const [showLibrary, setShowLibrary] = useState(false);

  const handleStart = (config: WorkoutConfig) => {
    saveConfig(config);
    router.push('/execution');
  };

  if (showLibrary) {
    return <ExerciseLibrary onClose={() => setShowLibrary(false)} />;
  }

  return (
    <ConfigScreen
      onStart={handleStart}
      onNavigateToLibrary={() => setShowLibrary(true)}
    />
  );
}
