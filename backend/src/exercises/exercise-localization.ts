import { EXERCISE_NAME_TRANSLATIONS } from './data/exercise-name-translations';

type EnglishExerciseName = (typeof EXERCISE_NAME_TRANSLATIONS)[number][0];

// Keep the migration's historical names available as lookup keys.
const revisedUkrainianNames: Partial<Record<EnglishExerciseName, string>> = {
  'Dumbbell Rollback Extension':
    'Розгинання рук із гантелями лежачи з відведенням за голову',
  'Dumbbell Kickback': 'Розгинання руки з гантеллю в нахилі',
  'Cable Kickback': 'Розгинання руки назад на нижньому блоці',
  'Hollow Body Hold': 'Статичне утримання «човника» на спині',
  'Flutter Kicks': 'Почергові махи ногами лежачи',
  'Russian Twist': 'Повороти корпусу сидячи',
  'Assault Bike (Air Bike)': 'Велотренажер із повітряним опором',
  'Jumping Jacks': 'Стрибки з розведенням рук і ніг',
  'Power Clean': 'Взяття штанги на груди в напівприсід',
};

const translationsByName = new Map<string, { en: string; uk: string }>(
  EXERCISE_NAME_TRANSLATIONS.flatMap(([en, storedUkrainianName]) => {
    const names = { en, uk: revisedUkrainianNames[en] ?? storedUkrainianName };

    return [
      [en, names],
      [storedUkrainianName, names],
    ];
  }),
);

export const getExerciseNameTranslations = (
  name: string,
  userId?: string | null,
) => (userId ? undefined : translationsByName.get(name));

export const withExerciseTranslations = <
  Exercise extends { name: string; userId?: string | null },
>(
  exercise: Exercise,
) => {
  const nameTranslations = getExerciseNameTranslations(
    exercise.name,
    exercise.userId,
  );

  return nameTranslations ? { ...exercise, nameTranslations } : exercise;
};
