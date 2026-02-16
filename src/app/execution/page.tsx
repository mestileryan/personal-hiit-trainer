'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { WorkoutConfig } from '../../types';
import { loadConfig } from '../../utils';
import WorkoutScreen from '../../components/WorkoutScreen';

export default function ExecutionPage() {
  const router = useRouter();
  const [config, setConfig] = useState<WorkoutConfig | null>(null);

  useEffect(() => {
    const saved = loadConfig();
    if (saved) {
      setConfig(saved);
    } else {
      router.push('/');
    }
  }, [router]);

  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Chargement...</p>
      </div>
    );
  }

  return (
    <WorkoutScreen
      config={config}
      onExit={() => router.push('/')}
    />
  );
}
