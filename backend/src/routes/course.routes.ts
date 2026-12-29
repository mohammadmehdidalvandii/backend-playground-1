import { Router } from "express";
import { courseController } from "../controllers/course.controller";
import { validate } from "../middlewares/validate.middleware";
import {
  courseIdParamSchema,
  createCourseSchema,
} from "../schemas/course.schema";

export const courseRouter = Router();

courseRouter.get("/", courseController.listCourses);

courseRouter.get(
  "/:courseId",
  validate(courseIdParamSchema, "params"),
  courseController.getCourseById
);

courseRouter.post(
  "/",
  validate(createCourseSchema, "body"),
  courseController.createCourse
);