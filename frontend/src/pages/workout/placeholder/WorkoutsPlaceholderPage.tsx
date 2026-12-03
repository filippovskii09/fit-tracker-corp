import { useDictionary } from '@locales';

const WorkoutsPlaceholderPage = () => {
  const dictionary = useDictionary();

  return (
    <main className="flex h-full items-center justify-center text-center text-xl text-text-subtle">
      {dictionary.workout.placeholder.soon}
    </main>
  );
};

export default WorkoutsPlaceholderPage;
