import type { ExerciseInfoResponse } from '@types';
import type { Locale } from './locale-context';

const muscleGroups = {
  Chest: 'Груди',
  Back: 'Спина',
  Legs: 'Ноги',
  Shoulders: 'Плечі',
  Biceps: 'Біцепс',
  Triceps: 'Трицепс',
  Abs: 'Прес',
  Cardio: 'Кардіо',
  'Full Body': 'Усе тіло',
};

export const getExerciseName = (
  exercise: Pick<ExerciseInfoResponse, 'nameTranslations'> & { name?: string },
  locale: Locale,
) => exercise.nameTranslations?.[locale] ?? exercise.name ?? '';

export const getMuscleGroup = (
  group: keyof typeof muscleGroups,
  locale: Locale,
) => (locale === 'uk' ? (muscleGroups[group] ?? group) : group);
