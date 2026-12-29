import { reportRepository } from "../repositories/report.repository";
import type {
  EnrollmentReportFilter,
  EnrollmentReportRow,
} from "../types/report.types";

export const reportService = {
  async getEnrollmentReport(
    filter?: EnrollmentReportFilter
  ): Promise<EnrollmentReportRow[]> {
    return reportRepository.getEnrollmentReport(filter);
  },
};