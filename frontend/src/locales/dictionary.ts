import {
  authLocale,
  calendarLocale,
  commonLocale,
  modalsLocales,
  navigationLocale,
  workoutLocales,
} from './en';

export const DICTIONARY = {
  auth: authLocale,
  common: commonLocale,
  calendar: calendarLocale,
  modals: modalsLocales,
  navigation: navigationLocale,
  workout: workoutLocales,
} as const;

export type AuthValidationMessages = {
  required: string;
  email: string;
  minLength: (min: number) => string;
};
