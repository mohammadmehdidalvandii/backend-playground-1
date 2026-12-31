import type { EnrollmentReportQuery } from "../schemas/report.schema";
import { reportService } from "../services/report.service";
import type { ExpressHandler } from "../types/http.types";

const getEnrollmentReport: ExpressHandler = async (_req, res) => {
  const query = res.locals.query as EnrollmentReportQuery;
  const rows = await reportService.getEnrollmentReport(query);
  res.status(200).json({ data: rows });
};

const getReportsSummary: ExpressHandler = async (_req, res) => {
  const summary = await reportService.getReportsSummary();
  res.status(200).json({ data: summary });
};

export const reportController = {
  getEnrollmentReport,
  getReportsSummary,
};