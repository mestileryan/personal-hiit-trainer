export interface ExerciseVariant {
  level_name: string;
  description: string;
  difficulty: number;
  intensity_ratio: number;
  image_url?: string;
}

export interface Exercise {
  id: string;
  name: string;
  tags: string[];
  variants: ExerciseVariant[];
}

export const EXERCISES: Exercise[] = [
  {
    id: 'burpees',
    name: 'Burpees',
    tags: ['full-body', 'cardio'],
    variants: [
      { level_name: 'Débutant', description: 'Burpee sans pompe, remonter doucement', difficulty: 1, intensity_ratio: 5 },
      { level_name: 'Intermédiaire', description: 'Burpee classique avec pompe', difficulty: 3, intensity_ratio: 7 },
      { level_name: 'Avancé', description: 'Burpee avec saut groupé', difficulty: 5, intensity_ratio: 9 },
    ],
  },
  {
    id: 'squats',
    name: 'Squats',
    tags: ['jambes', 'fessiers'],
    variants: [
      { level_name: 'Débutant', description: 'Squat au poids du corps', difficulty: 1, intensity_ratio: 2 },
      { level_name: 'Intermédiaire', description: 'Squat sauté', difficulty: 3, intensity_ratio: 6 },
      { level_name: 'Avancé', description: 'Pistol squat', difficulty: 5, intensity_ratio: 4 },
    ],
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    tags: ['cardio', 'abdos'],
    variants: [
      { level_name: 'Débutant', description: 'Rythme lent et contrôlé', difficulty: 1, intensity_ratio: 4 },
      { level_name: 'Intermédiaire', description: 'Rythme modéré', difficulty: 3, intensity_ratio: 7 },
      { level_name: 'Avancé', description: 'Rythme rapide avec croisé', difficulty: 5, intensity_ratio: 9 },
    ],
  },
  {
    id: 'push-ups',
    name: 'Pompes',
    tags: ['pectoraux', 'bras'],
    variants: [
      { level_name: 'Débutant', description: 'Pompes sur les genoux', difficulty: 1, intensity_ratio: 1 },
      { level_name: 'Intermédiaire', description: 'Pompes classiques', difficulty: 3, intensity_ratio: 2 },
      { level_name: 'Avancé', description: 'Pompes claquées', difficulty: 5, intensity_ratio: 5 },
    ],
  },
  {
    id: 'plank',
    name: 'Planche',
    tags: ['abdos', 'gainage'],
    variants: [
      { level_name: 'Débutant', description: 'Planche sur les avant-bras', difficulty: 1, intensity_ratio: 1 },
      { level_name: 'Intermédiaire', description: 'Planche bras tendus', difficulty: 3, intensity_ratio: 2 },
      { level_name: 'Avancé', description: 'Planche avec touches épaule', difficulty: 5, intensity_ratio: 4 },
    ],
  },
  {
    id: 'lunges',
    name: 'Fentes',
    tags: ['jambes', 'fessiers'],
    variants: [
      { level_name: 'Débutant', description: 'Fentes statiques', difficulty: 1, intensity_ratio: 2 },
      { level_name: 'Intermédiaire', description: 'Fentes alternées marchées', difficulty: 3, intensity_ratio: 4 },
      { level_name: 'Avancé', description: 'Fentes sautées alternées', difficulty: 5, intensity_ratio: 8 },
    ],
  },
];
