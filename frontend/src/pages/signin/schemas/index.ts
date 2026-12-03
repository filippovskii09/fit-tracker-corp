import * as Yup from 'yup';

import type { AuthValidationMessages } from '@locales';

export const createSigninSchema = (validation: AuthValidationMessages) =>
  Yup.object().shape({
    email: Yup.string().email(validation.email).required(validation.required),
    password: Yup.string().required(validation.required),
  });

export const SigninInitialValues = {
  email: '',
  password: '',
};

export type SigninInitialValuesType = typeof SigninInitialValues;
