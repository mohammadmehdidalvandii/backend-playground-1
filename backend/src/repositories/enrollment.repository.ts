import { AppDataSource } from "../db/data-source";
import { EnrollmentEntity } from "../entities/enrollment.entity";
import type { CreateEnrollmentInput } from "../schemas/enrollment.schema";
import type { Enrollment } from "../types/enrollment.types";

const getRepo = () => AppDataSource.getRepository(EnrollmentEntity);

export const enrollmentRepository = {
  async findAll(): Promise<Enrollment[]> {
    return getRepo().find({ order: { id: "ASC" } });
  },

  async findByStudentAndCourse(
    studentId: number,
    courseId: number
  ): Promise<Enrollment | null> {
    return getRepo().findOneBy({ studentId, courseId });
  },

  async create(input: CreateEnrollmentInput): Promise<Enrollment> {
    const repo = getRepo();
    const enrollment = repo.create({
      studentId: input.studentId,
      courseId: input.courseId,
    });
    return repo.save(enrollment);
  },
};