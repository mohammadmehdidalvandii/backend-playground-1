import { AppDataSource } from "../db/data-source";
import { CourseEntity } from "../entities/course.entity";
import type { CreateCourseInput } from "../schemas/course.schema";
import type { Course } from "../types/course.types";

const getRepo = () => AppDataSource.getRepository(CourseEntity);

export const courseRepository = {
  async findAll(): Promise<Course[]> {
    return getRepo().find({ order: { id: "ASC" } });
  },

  async findById(id: number): Promise<Course | null> {
    return getRepo().findOneBy({ id });
  },

  async create(input: CreateCourseInput): Promise<Course> {
    const repo = getRepo();
    const course = repo.create({
      title: input.title,
      description: input.description ?? null,
    });
    return repo.save(course);
  },
};