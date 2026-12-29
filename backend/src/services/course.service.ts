import { createAppError } from "../errors/app-error";
import { courseRepository } from "../repositories/course.repository";
import type { CreateCourseInput } from "../schemas/course.schema";
import type { Course } from "../types/course.types";

export const courseService = {
  getAllCourses(): Course[] {
    return courseRepository.findAll();
  },

  getCourseById(id: number): Course {
    const course = courseRepository.findById(id);
    if (!course) {
      throw createAppError("Course not found", 404);
    }
    return course;
  },

  createCourse(input: CreateCourseInput): Course {
    return courseRepository.create(input);
  },
};