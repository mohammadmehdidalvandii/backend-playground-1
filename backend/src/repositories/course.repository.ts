import type { CreateCourseInput } from "../schemas/course.schema";
import type { Course } from "../types/course.types";

const courses: Course[] = [];
let nextId = 1;

export const courseRepository = {
  findAll(): Course[] {
    return courses;
  },

  findById(id: number): Course | undefined {
    return courses.find((course) => course.id === id);
  },

  create(input: CreateCourseInput): Course {
    const newCourse: Course = {
      id: nextId++,
      title: input.title,
    };

    courses.push(newCourse);
    return newCourse;
  },
};