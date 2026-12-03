import { fireEvent, render, screen, userEvent } from '@testUtils';
import { DICTIONARY } from '@locales';
import { ViewExerciseCard } from '../../components/workout/view/ViewExerciseCard';
import { createExercise } from '../../components/workout/view/specs/fixtures';
import { ukrainianDictionary } from '../uk';

const names = { en: 'Barbell Bench Press', uk: 'Жим штанги лежачи' };
const exercise = createExercise({
  name: names.uk,
  nameTranslations: names,
});

describe('Browser language', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    document.documentElement.lang = 'en';
  });

  it('uses the first supported browser language for the UI and exercise names', async () => {
    jest
      .spyOn(navigator, 'languages', 'get')
      .mockReturnValue(['pl-PL', 'uk-UA', 'en']);
    const user = userEvent.setup();

    render(<ViewExerciseCard exercise={exercise} />, { withLocale: true });

    expect(document.documentElement).toHaveAttribute('lang', 'uk');
    expect(screen.getByRole('heading', { name: names.uk })).toBeVisible();
    expect(
      screen.queryByRole('heading', { name: names.en }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('1 підхід')).toBeVisible();

    await user.click(
      screen.getByRole('button', { name: new RegExp(names.uk) }),
    );
    expect(
      await screen.findByText(ukrainianDictionary.workout.weight),
    ).toBeVisible();
    expect(
      screen.queryByText(DICTIONARY.workout.weight),
    ).not.toBeInTheDocument();
  });

  it('falls back to English and follows browser language changes', () => {
    const preferences = jest
      .spyOn(navigator, 'languages', 'get')
      .mockReturnValue(['fr-FR']);
    jest.spyOn(navigator, 'language', 'get').mockReturnValue('fr-FR');

    render(<ViewExerciseCard exercise={exercise} />, { withLocale: true });

    expect(document.documentElement).toHaveAttribute('lang', 'en');
    expect(screen.getByRole('heading', { name: names.en })).toBeVisible();

    preferences.mockReturnValue(['uk-UA']);
    fireEvent(window, new Event('languagechange'));

    expect(document.documentElement).toHaveAttribute('lang', 'uk');
    expect(screen.getByRole('heading', { name: names.uk })).toBeVisible();
  });
});
