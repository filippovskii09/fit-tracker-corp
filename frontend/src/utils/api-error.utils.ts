import axios from 'axios';

import { DICTIONARY } from '@locales';
import type { Locale } from '@locales';
import { ukrainianDictionary } from '../locales/uk';

const ukrainianErrors: Partial<Record<string, string>> = {
  'Wrong credentials!': 'Неправильна адреса електронної пошти або пароль',
  'Field cannot be empty': 'Заповніть це поле',
  'Must be a string': 'Введіть текст',
  'User with this email allready exists!':
    'Обліковий запис із цією поштою вже існує',
  'Please provide a valid email address':
    'Введіть дійсну адресу електронної пошти',
  'Username must be 50 characters or less':
    'Ім’я має містити щонайбільше 50 символів',
  'Password is too weak. It must have at least 8 characters, 1 uppercase, 1 lowercase, 1 number, and 1 symbol.':
    'Пароль має містити щонайменше 8 символів, велику й малу літери, цифру та спеціальний символ',
};

const getOriginalErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (
      data &&
      Array.isArray(data.message) &&
      typeof data.message[0] === 'string'
    ) {
      return data.message[0];
    }

    if (data && typeof data.message === 'string') {
      return data.message;
    }

    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return DICTIONARY.common.errors.unknown;
};

export const getErrorMessage = (
  error: unknown,
  locale: Locale = 'en',
): string => {
  const message = getOriginalErrorMessage(error);
  return locale === 'uk'
    ? (ukrainianErrors[message] ?? ukrainianDictionary.common.errors.unknown)
    : message;
};
