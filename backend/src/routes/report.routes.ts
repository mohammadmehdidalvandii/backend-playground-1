import { Router } from "express";
import { reportController } from "../controllers/report.controller";
import { validate } from "../middlewares/validate.middleware";
import { enrollmentReportQuerySchema } from "../schemas/report.schema";

export const reportRouter = Router();

reportRouter.get(
  "/enrollments",
  validate(enrollmentReportQuerySchema, "query"),
  reportController.getEnrollmentReport
);

reportRouter.get("/summary", reportController.getReportsSummary);