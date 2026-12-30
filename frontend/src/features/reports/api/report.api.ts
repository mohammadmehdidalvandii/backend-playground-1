import { apiRequest } from "../../../shared/api/client";
import type { ReportsResponse } from "../types/report.types";

export function getReportsSummaryRequest(): Promise<ReportsResponse> {
  return apiRequest<ReportsResponse>("/reports/enrollments");
}