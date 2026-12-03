import { Box, Typography, Chip } from '@mui/material';

import { BaseAutocomplete } from '@ui';
import {
  getExerciseName,
  getMuscleGroup,
  useDictionary,
  useLocale,
} from '@locales';
import type { IExerciseSelectProps } from './types';
import { useGetAllExercises } from './queries';

export const ExerciseSelect = ({
  onSelect,
  disabled,
}: IExerciseSelectProps) => {
  const { data: exercises = [], isLoading } = useGetAllExercises();
  const { locale } = useLocale();
  const { searchExercise } = useDictionary().workout.create;
  return (
    <BaseAutocomplete
      disabled={disabled || isLoading}
      options={exercises}
      getOptionLabel={(option) => getExerciseName(option, locale)}
      getOptionKey={(option) => option.id}
      filterOptions={(options, state) => {
        const inputValue = state.inputValue.toLowerCase();
        return options.filter(
          (option) =>
            getExerciseName(option, locale)
              .toLowerCase()
              .includes(inputValue) ||
            getMuscleGroup(option.muscleGroup, locale)
              .toLowerCase()
              .includes(inputValue),
        );
      }}
      renderOption={(props, option) => {
        const { key, ...otherProps } = props;
        return (
          <li
            key={key}
            {...otherProps}
            style={{ borderBottom: '1px solid var(--app-dialog-border)' }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              width="100%"
              alignItems="center"
            >
              <Typography variant="body1" color="textPrimary">
                {getExerciseName(option, locale)}
              </Typography>
              <Chip
                label={getMuscleGroup(option.muscleGroup, locale)}
                size="small"
                sx={{
                  backgroundColor: 'var(--color-accent-soft)',
                  color: 'var(--color-primary)',
                  fontSize: '10px',
                  height: '20px',
                }}
              />
            </Box>
          </li>
        );
      }}
      onChange={(_, value) => {
        if (value) {
          onSelect(value);
        }
      }}
      loading={isLoading}
      label={searchExercise}
    />
  );
};
