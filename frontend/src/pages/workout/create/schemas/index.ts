import * as Yup from 'yup';

import type { Locale } from '@locales';
import { workoutValidation } from './messages';

export const createWorkoutInitialValues = (date?: string) => ({
  name: '',
  date: date ?? new Date().toISOString().split('T')[0],
  exercises: [],
});

export const createWorkoutSchema = (locale: Locale) => {
  const messages = workoutValidation[locale];
  return Yup.object().shape({
    name: Yup.string().required(messages.name),
    date: Yup.string().required(messages.required),
    exercises: Yup.array()
      .of(
        Yup.object().shape({
          exerciseId: Yup.string().required(messages.required),
          name: Yup.string().required(messages.required),
          muscleGroup: Yup.string().required(messages.required),
          sets: Yup.array()
            .of(
              Yup.object().shape({
                weight: Yup.number()
                  .min(0, messages.weight)
                  .typeError(messages.number),
                reps: Yup.number()
                  .min(1, messages.reps)
                  .required(messages.required)
                  .typeError(messages.number),
              }),
            )
            .min(1, messages.sets),
        }),
      )
      .min(1, messages.exercises),
  });
};
