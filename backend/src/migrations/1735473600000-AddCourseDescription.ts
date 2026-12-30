import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddCourseDescription1735473600000 implements MigrationInterface {
  name = "AddCourseDescription1735473600000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "courses"
      ADD COLUMN "description" text NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "courses"
      DROP COLUMN "description"
    `);
  }
}