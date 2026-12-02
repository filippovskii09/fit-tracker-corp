export const SEO = {
  signin: {
    title: 'Sign in | Fit Tracker Corp',
    description:
      'Sign in to Fit Tracker Corp to open your workout calendar and continue tracking training progress.',
  },
  register: {
    title: 'Create account | Fit Tracker Corp',
    description:
      'Create a Fit Tracker Corp account to start logging workouts, exercises, sets, weight, and reps.',
  },
  dashboard: {
    title: 'Workout dashboard | Fit Tracker Corp',
    description:
      'Review your workout calendar, pick training dates, and keep your fitness history organized.',
  },
  createWorkout: {
    title: 'Create workout | Fit Tracker Corp',
    description:
      'Build a workout with exercises, sets, reps, and weights before saving it to your training history.',
  },
  workouts: {
    title: 'Workouts | Fit Tracker Corp',
    description:
      'The workouts listing is on its way — check back soon to browse your training history here.',
  },
  viewWorkout: {
    title: 'Workout details | Fit Tracker Corp',
    description:
      'Review saved workout details, including exercises, sets, reps, and weights from your training history.',
  },
} as const;

export const ukrainianSeo: Record<
  keyof typeof SEO,
  { title: string; description: string }
> = {
  signin: {
    title: 'Вхід | Fit Tracker Corp',
    description: 'Увійдіть, щоб відкрити календар і стежити за прогресом.',
  },
  register: {
    title: 'Реєстрація | Fit Tracker Corp',
    description: 'Створіть обліковий запис, щоб записувати тренування.',
  },
  dashboard: {
    title: 'Календар тренувань | Fit Tracker Corp',
    description: 'Переглядайте календар і вибирайте дати тренувань.',
  },
  createWorkout: {
    title: 'Створення тренування | Fit Tracker Corp',
    description:
      'Додайте вправи, підходи та повторення і збережіть тренування.',
  },
  workouts: {
    title: 'Тренування | Fit Tracker Corp',
    description: 'Історія ваших тренувань.',
  },
  viewWorkout: {
    title: 'Деталі тренування | Fit Tracker Corp',
    description: 'Переглядайте вправи, підходи, повторення та вагу.',
  },
};
