import { useEffect, useState } from "react";
import { getReportsSummaryRequest } from "../features/reports/api/report.api";
import { CourseSummaryTable } from "../features/reports/components/CourseSummaryTable";
import { ReportStats } from "../features/reports/components/ReportStats";
import type { ReportsSummary } from "../features/reports/types/report.types";

export function ReportsPage() {
  const [report, setReport] = useState<ReportsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchReports() {
      try {
        const response = await getReportsSummaryRequest();
        if (isMounted) {
          setReport(response.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load reports"
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchReports();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">Reports</h1>
          <p className="mt-1 text-sm text-slate-600">
            Overview of students, courses, and enrollment statistics.
          </p>
        </header>

        {isLoading && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Loading reports...
          </div>
        )}

        {error && !isLoading && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {!isLoading && !error && report && (
          <>
            <ReportStats
              totalStudents={report.totalStudents}
              totalCourses={report.totalCourses}
              totalEnrollments={report.totalEnrollments}
            />
            <CourseSummaryTable
              summaries={
                Array.isArray(report.courseSummaries)
                  ? report.courseSummaries
                  : []
              }
            />
          </>
        )}
      </div>
    </main>
  );
}