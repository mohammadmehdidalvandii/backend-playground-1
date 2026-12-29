import { Router } from "express";
import { enrollmentController } from "../controllers/enrollment.controller";
import { validate } from "../middlewares/validate.middleware";
import { createEnrollmentSchema } from "../schemas/enrollment.schema";

export const enrollmentRouter = Router();

enrollmentRouter.get("/", enrollmentController.listEnrollments);

enrollmentRouter.post(
  "/",
  validate(createEnrollmentSchema, "body"),
  enrollmentController.createEnrollment
);