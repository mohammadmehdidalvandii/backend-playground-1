import { createAppError } from "../errors/app-error";
import { courseRepository } from "../repositories/course.repository";
import type { CreateCourseInput } from "../schemas/course.schema";
import type { Course } from "../types/course.types";

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    return courseRepository.findAll();
  },

  async getCourseById(id: number): Promise<Course> {
    const course = await courseRepository.findById(id);
    if (!course) {
      throw createAppError("Course not found", 404);
    }
    return course;
  },

  async createCourse(input: CreateCourseInput): Promise<Course> {
    return courseRepository.create(input);
  },
};