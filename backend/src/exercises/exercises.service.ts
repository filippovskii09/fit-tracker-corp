import { ConflictException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { ValidationMessages } from '@src/common/messages';
import { ExerciseEntity } from './entities/exercise.entity';
import { INITIAL_EXERCISES } from './data/initial-exercises';
import { CreateExerciseDto } from './dto';
import { getExerciseNameTranslations } from './exercise-localization';

@Injectable()
export class ExercisesService {
  private readonly logger = new Logger(ExercisesService.name);

  constructor(
    @InjectRepository(ExerciseEntity)
    private readonly exerciseRepository: Repository<ExerciseEntity>,
  ) {}

  async create(
    createExerciseDto: CreateExerciseDto,
    userId: string | null = null,
  ) {
    const existing = await this.exerciseRepository.findOne({
      where: { name: createExerciseDto.name },
    });
    if (existing)
      throw new ConflictException(ValidationMessages.Exercise.AllReadyExist);
    return this.exerciseRepository.save({ ...createExerciseDto, userId });
  }

  async findAll() {
    const exercises = await this.exerciseRepository.find({
      order: { name: 'ASC' },
      select: ['id', 'name', 'muscleGroup', 'userId'],
    });

    return exercises.map(({ id, name, muscleGroup, userId }) => {
      const nameTranslations = getExerciseNameTranslations(name, userId);
      return nameTranslations
        ? { id, name, muscleGroup, nameTranslations }
        : { id, name, muscleGroup };
    });
  }

  async seed() {
    const count = await this.exerciseRepository.count();
    if (count > 0) {
      this.logger.warn('Seeding skipped: Database is not empty.');
      return;
    }

    this.logger.log('Starting seeding process...');

    const exercises = this.exerciseRepository.create(INITIAL_EXERCISES);

    await this.exerciseRepository.save(exercises);

    this.logger.log(`Successfully seeded ${exercises.length} exercises.`);
  }
}
