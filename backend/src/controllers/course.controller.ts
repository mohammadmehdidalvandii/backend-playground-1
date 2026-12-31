import type {
  CourseIdParam,
  CreateCourseInput,
} from "../schemas/course.schema";
import { courseService } from "../services/course.service";
import type { ExpressHandler } from "../types/http.types";

const listCourses: ExpressHandler = async (_req, res) => {
  const courses = await courseService.getAllCourses();
  res.status(200).json({ data: courses });
};

const getCourseById: ExpressHandler = async (_req, res) => {
  const { courseId } = res.locals.params as CourseIdParam;
  const course = await courseService.getCourseById(courseId);
  res.status(200).json({ data: course });
};

const createCourse: ExpressHandler = async (req, res) => {
  const input = req.body as CreateCourseInput;
  const course = await courseService.createCourse(input);
  res.status(201).json({ data: course });
};

export const courseController = {
  listCourses,
  getCourseById,
  createCourse,
};