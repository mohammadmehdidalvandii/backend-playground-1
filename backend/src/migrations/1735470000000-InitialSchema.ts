import type { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1735470000000 implements MigrationInterface {
  name = "InitialSchema1735470000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "students" (
        "id" SERIAL NOT NULL,
        "name" character varying(100) NOT NULL,
        CONSTRAINT "PK_students" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "courses" (
        "id" SERIAL NOT NULL,
        "title" character varying(150) NOT NULL,
        CONSTRAINT "PK_courses" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "enrollments" (
        "id" SERIAL NOT NULL,
        "student_id" integer NOT NULL,
        "course_id" integer NOT NULL,
        CONSTRAINT "uq_student_course" UNIQUE ("student_id", "course_id"),
        CONSTRAINT "PK_enrollments" PRIMARY KEY ("id"),
        CONSTRAINT "FK_enrollments_student" FOREIGN KEY ("student_id")
          REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "FK_enrollments_course" FOREIGN KEY ("course_id")
          REFERENCES "courses"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "enrollments"`);
    await queryRunner.query(`DROP TABLE "courses"`);
    await queryRunner.query(`DROP TABLE "students"`);
  }
}