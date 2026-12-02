import { EXERCISE_NAME_TRANSLATIONS } from './data/exercise-name-translations';

const translationsByName = new Map<string, { en: string; uk: string }>(
  EXERCISE_NAME_TRANSLATIONS.flatMap(([en, uk]) => [
    [en, { en, uk }] as const,
    [uk, { en, uk }] as const,
  ]),
);

export const withExerciseTranslations = <
  Exercise extends { name: string; userId?: string | null },
>(
  exercise: Exercise,
) => {
  const nameTranslations = exercise.userId
    ? undefined
    : translationsByName.get(exercise.name);

  return nameTranslations ? { ...exercise, nameTranslations } : exercise;
};
