export const ukrainianDictionary = {
  auth: {
    register: {
      title: 'Створити обліковий запис',
      success: 'Обліковий запис створено! Увійдіть, щоб продовжити.',
      submitBtn: 'Зареєструватися',
      haveAccount: 'Вже маєте обліковий запис?',
      loginLink: 'Увійти',
    },
    login: {
      title: 'Вхід',
      submitBtn: 'Увійти',
      noAccount: 'Ще не маєте облікового запису?',
      registerLink: 'Зареєструватися',
      success: 'З поверненням!',
    },
    fields: {
      firstName: { label: 'Ім’я', placeholder: 'Олександр' },
      email: { label: 'Електронна пошта', placeholder: 'john@example.com' },
      password: { label: 'Пароль', placeholder: '••••••••' },
    },
  },
  common: {
    validation: {
      required: 'Це поле обов’язкове!',
      email: 'Некоректна адреса електронної пошти',
      minLength: (min: number) => `Мінімальна кількість символів — ${min}`,
    },
    errors: {
      unknown: 'Сталася невідома помилка',
    },
  },
  calendar: {
    buttons: {
      today: 'Сьогодні',
      previousMonth: 'Попередній місяць',
      nextMonth: 'Наступний місяць',
    },
  },
  modals: {
    WORKOUT_CREATE: {
      TITLE: 'Створити тренування?',
      TEXT: 'Хочете створити тренування на цей день?',
      CANCEL_BUTTON_TEXT: 'Ні',
      CONFIRM_BUTTON_TEXT: 'Так',
    },
    WORKOUT_DELETE: {
      TITLE: 'Видалити тренування?',
      TEXT: 'Ви хочете видалити це тренування?',
      CANCEL_BUTTON_TEXT: 'Ні',
      CONFIRM_BUTTON_TEXT: 'Так',
    },
  },
  navigation: {
    ariaLabel: 'Головна навігація',
    home: 'Головна',
    workouts: 'Тренування',
  },
  workout: {
    create: {
      success: 'Тренування збережено!',
      error: 'Не вдалося зберегти тренування',
      titlePlaceholder: 'Назва тренування…',
      addExercise: 'Додати вправу',
      buttonLoading: 'Збереження…',
      submitButton: 'Завершити тренування',
      addSet: 'Додати підхід',
      removeExercise: 'Видалити вправу',
      removeSet: 'Видалити підхід',
      goBack: 'Назад',
    },
    view: {
      idAllowed: 'Відсутній ідентифікатор',
      notFound: 'Тренування не знайдено',
      error: 'Не вдалося завантажити тренування',
    },
    remove: {
      ariaLabel: 'Відкрити підтвердження видалення тренування',
      success: 'Тренування видалено',
      error: 'Не вдалося видалити тренування',
      removing: 'Видалення тренування…',
    },
    weight: 'Вага',
    reps: 'Повторення',
    kg: 'кг',
    sets: 'підходи',
    placeholder: { soon: 'Незабаром' },
  },
} as const;
