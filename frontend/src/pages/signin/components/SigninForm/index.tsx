import { Formik, Form, Field } from 'formik';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { clearCachedWorkouts, getErrorMessage } from '@utils';
import { BaseButton, BaseInput } from '@ui';
import { APP_ROUTES } from '@constants';
import { RevalidateOnLocaleChange, useDictionary, useLocale } from '@locales';
import { useSignin } from '../../queries';
import {
  SigninInitialValues,
  createSigninSchema,
  type SigninInitialValuesType,
} from '../../schemas';

export const SigninForm = () => {
  const navigate = useNavigate();
  const { mutate: signin, isPending } = useSignin();

  const dictionary = useDictionary();
  const { locale } = useLocale();
  const t = dictionary.auth.login;
  const f = dictionary.auth.fields;

  const handleSubmit = (values: SigninInitialValuesType) => {
    signin(values, {
      onSuccess: (data) => {
        clearCachedWorkouts();
        localStorage.setItem('accessToken', data.accessToken);
        toast.success(t.success);
        navigate(APP_ROUTES.DASHBOARD);
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, locale));
      },
    });
  };

  return (
    <Formik
      initialValues={SigninInitialValues}
      validationSchema={createSigninSchema(dictionary.common.validation)}
      onSubmit={handleSubmit}
    >
      {({ isValid, dirty }) => (
        <Form>
          <RevalidateOnLocaleChange />
          <Field
            name="email"
            label={f.email.label}
            placeholder={f.email.placeholder}
            type="email"
            InputLabelProps={{ shrink: true }}
            component={BaseInput}
          />
          <Field
            name="password"
            label={f.password.label}
            placeholder={f.password.placeholder}
            type="password"
            InputLabelProps={{ shrink: true }}
            component={BaseInput}
          />

          <BaseButton
            type="submit"
            isLoading={isPending}
            disabled={!isValid || !dirty}
            sx={{ mt: 3 }}
          >
            {t.submitBtn}
          </BaseButton>
        </Form>
      )}
    </Formik>
  );
};
