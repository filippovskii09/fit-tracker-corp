import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ConflictException } from '@nestjs/common';

import { ExercisesService } from '../exercises.service';
import { INITIAL_EXERCISES } from '../data/initial-exercises';
import { ExerciseEntity } from '../entities/exercise.entity';
import { MuscleGroup } from '../enums';

describe('ExercisesService', () => {
  let service: ExercisesService;

  const mockExerciseRepository = {
    findOne: jest.fn(),
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    count: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExercisesService,
        {
          provide: getRepositoryToken(ExerciseEntity),
          useValue: mockExerciseRepository,
        },
      ],
    }).compile();

    service = module.get<ExercisesService>(ExercisesService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new exercise', async () => {
      const dto = { name: 'Bench Press', muscleGroup: MuscleGroup.CHEST };
      mockExerciseRepository.findOne.mockResolvedValue(null);
      mockExerciseRepository.save.mockResolvedValue({ id: 'uuid', ...dto });

      const result = await service.create(dto, 'user-123');

      expect(result).toHaveProperty('id');
      expect(mockExerciseRepository.save).toHaveBeenCalledWith({
        ...dto,
        userId: 'user-123',
      });
    });

    it('should throw ConflictException if exercise name exists', async () => {
      mockExerciseRepository.findOne.mockResolvedValue({ id: '1' });
      const dto = { name: 'Bench Press', muscleGroup: MuscleGroup.CHEST };

      await expect(service.create(dto)).rejects.toThrow(ConflictException);
    });
  });

  describe('findAll', () => {
    it('should return an array of exercises', async () => {
      const exercises = [
        { id: 'asd', name: 'Push up', muscleGroup: MuscleGroup.CHEST },
      ];
      mockExerciseRepository.find.mockResolvedValue(exercises);

      const result = await service.findAll();
      expect(result).toEqual(exercises);
    });

    const benchPressNames = {
      en: 'Barbell Bench Press',
      uk: 'Жим штанги лежачи',
    };

    it.each(Object.values(benchPressNames))(
      'returns the exact translations when the database stores %s',
      async (name) => {
        const systemExercise = { id: 'system', muscleGroup: MuscleGroup.CHEST };
        mockExerciseRepository.find.mockResolvedValue([
          { ...systemExercise, name, userId: null },
        ]);

        await expect(service.findAll()).resolves.toEqual([
          { ...systemExercise, name, nameTranslations: benchPressNames },
        ]);
      },
    );

    it('keeps a user-owned name even when it matches a built-in exercise', async () => {
      const customExercise = {
        id: 'custom',
        name: benchPressNames.en,
        muscleGroup: MuscleGroup.CHEST,
      };
      mockExerciseRepository.find.mockResolvedValue([
        { ...customExercise, userId: 'owner' },
      ]);

      await expect(service.findAll()).resolves.toEqual([customExercise]);
      expect(mockExerciseRepository.find).toHaveBeenCalledWith(
        expect.objectContaining({ select: expect.arrayContaining(['userId']) }),
      );
    });

    it('returns revised Ukrainian wording for the historical stored name', async () => {
      const historicalExercise = {
        id: 'core',
        name: 'Утримання hollow body',
        muscleGroup: MuscleGroup.ABS,
      };
      mockExerciseRepository.find.mockResolvedValue([
        { ...historicalExercise, userId: null },
      ]);

      await expect(service.findAll()).resolves.toEqual([
        {
          ...historicalExercise,
          nameTranslations: {
            en: 'Hollow Body Hold',
            uk: 'Статичне утримання «човника» на спині',
          },
        },
      ]);
    });

    it('provides both languages for every seeded exercise', async () => {
      mockExerciseRepository.find.mockResolvedValue(INITIAL_EXERCISES);

      const exercises = await service.findAll();
      expect(exercises).toHaveLength(INITIAL_EXERCISES.length);
      expect(exercises).toEqual(
        INITIAL_EXERCISES.map(({ name, muscleGroup }) =>
          expect.objectContaining({
            name,
            muscleGroup,
            nameTranslations: {
              en: expect.stringMatching(/\S/),
              uk: expect.stringMatching(/\p{Script=Cyrillic}/u),
            },
          }),
        ),
      );
    });
  });

  describe('seed', () => {
    it('should skip seeding if exercises already exist', async () => {
      mockExerciseRepository.count.mockResolvedValue(10);
      const loggerSpy = jest.spyOn(service['logger'], 'warn');

      await service.seed();

      expect(mockExerciseRepository.count).toHaveBeenCalled();
      expect(mockExerciseRepository.save).not.toHaveBeenCalled();
      expect(loggerSpy).toHaveBeenCalledWith(
        expect.stringContaining('Seeding skipped'),
      );
    });

    it('should seed exercises if database is empty', async () => {
      mockExerciseRepository.count.mockResolvedValue(0);
      mockExerciseRepository.create.mockReturnValue([]);
      mockExerciseRepository.save.mockResolvedValue([]);

      await service.seed();

      expect(mockExerciseRepository.count).toHaveBeenCalled();
      expect(mockExerciseRepository.create).toHaveBeenCalled();
      expect(mockExerciseRepository.save).toHaveBeenCalled();
    });
  });
});
