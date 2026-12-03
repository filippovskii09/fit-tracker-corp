const pluralRules = new Intl.PluralRules('uk');
const setForms = { one: 'підхід', few: 'підходи', many: 'підходів' };

export const ukrainianDictionary = {
  auth: {
    register: {
      title: 'Реєстрація',
      success: 'Обліковий запис створено. Тепер ви можете увійти.',
      submitBtn: 'Зареєструватися',
      haveAccount: 'Вже маєте обліковий запис?',
      loginLink: 'Увійти',
    },
    login: {
      title: 'Вхід',
      submitBtn: 'Увійти',
      noAccount: 'Ще не маєте облікового запису?',
      registerLink: 'Зареєструватися',
      success: 'Ви увійшли в обліковий запис.',
    },
    fields: {
      firstName: { label: 'Ім’я', placeholder: 'Олександр' },
      email: {
        label: 'Електронна пошта',
        placeholder: 'oleksandr@example.com',
      },
      password: { label: 'Пароль', placeholder: '••••••••' },
    },
  },
  common: {
    autocomplete: {
      clear: 'Очистити поле',
      close: 'Закрити список підказок',
      open: 'Показати список підказок',
      loading: 'Завантаження…',
      empty: 'Нічого не знайдено',
      placeholder: 'Введіть назву або групу м’язів',
    },
    validation: {
      required: 'Заповніть це поле',
      email: 'Введіть дійсну адресу електронної пошти',
      minLength: (min: number) => `Введіть щонайменше ${min} символів`,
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
      TEXT: 'Додати тренування на вибраний день?',
      CANCEL_BUTTON_TEXT: 'Скасувати',
      CONFIRM_BUTTON_TEXT: 'Створити',
    },
    WORKOUT_DELETE: {
      TITLE: 'Видалити тренування?',
      TEXT: 'Після видалення тренування зникне з історії.',
      CANCEL_BUTTON_TEXT: 'Скасувати',
      CONFIRM_BUTTON_TEXT: 'Видалити',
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
      searchExercise: 'Пошук вправ',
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
      ariaLabel: 'Видалити тренування',
      success: 'Тренування видалено',
      error: 'Не вдалося видалити тренування',
      removing: 'Видалення тренування…',
    },
    weight: 'Вага',
    reps: 'Повторення',
    kg: 'кг',
    setCount: (count: number) => {
      const form = pluralRules.select(count);
      return `${count} ${form === 'one' || form === 'few' ? setForms[form] : setForms.many}`;
    },
    placeholder: { soon: 'Незабаром' },
  },
} as const;
