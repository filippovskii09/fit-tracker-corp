import { render, screen, userEvent, within } from '@testUtils';
import { DICTIONARY } from '@locales';
import { ViewExerciseCard } from '../../components/workout/view/ViewExerciseCard';
import { createExercise } from '../../components/workout/view/specs/fixtures';
import { ukrainianDictionary } from '../uk';
import { languageLabels, languageNames } from '../language-options';
import { LanguageSelect } from '../LanguageSelect';

const names = { en: 'Barbell Bench Press', uk: 'Жим штанги лежачи' };
const exercise = createExercise({ name: names.uk, nameTranslations: names });

describe('LanguageSelect', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.lang = 'en';
  });

  it('switches exercise labels immediately and remembers the selected language', async () => {
    const user = userEvent.setup();
    const content = (
      <>
        <LanguageSelect />
        <ViewExerciseCard exercise={exercise} />
      </>
    );
    const { unmount } = render(content, { withLocale: true });

    expect(screen.getByRole('heading', { name: names.en })).toBeVisible();
    expect(screen.getByText(DICTIONARY.workout.weight)).not.toBeVisible();

    await user.click(
      screen.getByRole('combobox', { name: new RegExp(languageLabels.en) }),
    );
    const menu = await screen.findByRole('listbox');
    await user.click(
      within(menu).getByRole('option', { name: languageNames.uk }),
    );

    expect(screen.getByRole('heading', { name: names.uk })).toBeVisible();
    expect(
      screen.queryByRole('heading', { name: names.en }),
    ).not.toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('lang', 'uk');

    await user.click(
      screen.getByRole('button', { name: new RegExp(names.uk) }),
    );
    expect(
      await screen.findByText(ukrainianDictionary.workout.weight),
    ).toBeVisible();

    unmount();
    render(content, { withLocale: true });
    expect(
      screen.getByRole('combobox', { name: new RegExp(languageLabels.uk) }),
    ).toHaveTextContent(languageNames.uk);
    expect(screen.getByRole('heading', { name: names.uk })).toBeVisible();
  });
});
