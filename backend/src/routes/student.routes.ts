import { Router } from "express";
import { studentController } from "../controllers/student.controller";
import { validate } from "../middlewares/validate.middleware";
import {
  createStudentSchema,
  listStudentsQuerySchema,
  studentIdParamSchema,
  updateStudentSchema,
} from "../schemas/student.schema";

export const studentRouter = Router();

studentRouter.get(
  "/",
  validate(listStudentsQuerySchema, "query"),
  studentController.listStudents
);

studentRouter.get(
  "/:studentId",
  validate(studentIdParamSchema, "params"),
  studentController.getStudentById
);

studentRouter.post(
  "/",
  validate(createStudentSchema, "body"),
  studentController.createStudent
);

studentRouter.patch(
  "/:studentId",
  validate(studentIdParamSchema, "params"),
  validate(updateStudentSchema, "body"),
  studentController.updateStudent
);

studentRouter.delete(
  "/:studentId",
  validate(studentIdParamSchema, "params"),
  studentController.deleteStudent
);