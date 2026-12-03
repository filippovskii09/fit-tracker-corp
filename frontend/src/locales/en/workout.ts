export const workoutLocales = {
  create: {
    success: 'Workout saved!',
    error: 'Failed to save workout',
    titlePlaceholder: 'Workout Name...',
    addExercise: 'Add Exercise',
    searchExercise: 'Find Exercise',
    buttonLoading: 'Saving...',
    submitButton: 'Finish Workout',
    addSet: 'Add another Set',
    removeExercise: 'Remove exercise',
    removeSet: 'Remove set',
    goBack: 'Go back',
  },
  view: {
    idAllowed: 'ID undefined',
    notFound: 'Workout not found',
    error: 'Failed to load workout',
  },
  remove: {
    ariaLabel: 'Open delete workout modal',
    success: 'Workout deleted successfully',
    error: 'Failed to delete workout',
    removing: 'Removing workout...',
  },
  weight: 'Weight',
  reps: 'Reps',
  kg: 'kg',
  setCount: (count: number) => `${count} ${count === 1 ? 'set' : 'sets'}`,
  placeholder: {
    soon: 'Soon',
  },
} as const;
