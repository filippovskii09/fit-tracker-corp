import { MigrationInterface, QueryRunner } from 'typeorm';

import { EXERCISE_NAME_TRANSLATIONS } from '../exercises/data/exercise-name-translations';

export class TranslateExerciseNamesToUkrainian1775594552511 implements MigrationInterface {
  name = 'TranslateExerciseNamesToUkrainian1775594552511';

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const [englishName, ukrainianName] of EXERCISE_NAME_TRANSLATIONS) {
      await queryRunner.query(
        `UPDATE "exercises"
         SET "name" = $1, "updatedAt" = now()
         WHERE "name" = $2
           AND NOT EXISTS (
             SELECT 1
             FROM "exercises"
             WHERE "name" = $1
           )`,
        [ukrainianName, englishName],
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const [englishName, ukrainianName] of EXERCISE_NAME_TRANSLATIONS) {
      await queryRunner.query(
        `UPDATE "exercises"
         SET "name" = $1, "updatedAt" = now()
         WHERE "name" = $2
           AND NOT EXISTS (
             SELECT 1
             FROM "exercises"
             WHERE "name" = $1
           )`,
        [englishName, ukrainianName],
      );
    }
  }
}
