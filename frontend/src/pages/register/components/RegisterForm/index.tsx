import { Formik, Form, Field } from 'formik';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { getErrorMessage } from '@utils';
import { BaseButton, BaseInput } from '@ui';
import { APP_ROUTES } from '@constants';
import { RevalidateOnLocaleChange, useDictionary, useLocale } from '@locales';
import { useRegister } from '../../queries';
import {
  RegisterInitialValues,
  createRegisterSchema,
  type RegisterInitialValuesType,
} from '../../schemas';

export const RegisterForm = () => {
  const navigate = useNavigate();
  const { mutate: register, isPending } = useRegister();

  const dictionary = useDictionary();
  const { locale } = useLocale();
  const t = dictionary.auth.register;
  const f = dictionary.auth.fields;

  const handleSubmit = (values: RegisterInitialValuesType) => {
    register(values, {
      onSuccess: () => {
        toast.success(t.success);
        navigate(APP_ROUTES.AUTH.SIGNIN);
      },
      onError: (error) => {
        console.log(error);
        toast.error(getErrorMessage(error, locale));
      },
    });
  };

  return (
    <Formik
      initialValues={RegisterInitialValues}
      validationSchema={createRegisterSchema(dictionary.common.validation)}
      onSubmit={handleSubmit}
    >
      {({ isValid, dirty }) => (
        <Form>
          <RevalidateOnLocaleChange />
          <Field
            name="firstName"
            label={f.firstName.label}
            placeholder={f.firstName.placeholder}
            InputLabelProps={{ shrink: true }}
            component={BaseInput}
          />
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
