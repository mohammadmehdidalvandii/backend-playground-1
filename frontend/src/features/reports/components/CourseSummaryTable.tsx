import type { CourseEnrollmentSummary } from "../types/report.types";

interface CourseSummaryTableProps {
  summaries: CourseEnrollmentSummary[];
}

export function CourseSummaryTable({ summaries }: CourseSummaryTableProps) {
  if (summaries.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        No course enrollment data available yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">
          Enrollments by Course
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3">Course ID</th>
              <th className="px-5 py-3">Course Title</th>
              <th className="px-5 py-3 text-right">Students Enrolled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {summaries.map((item) => (
              <tr key={item.courseId} className="transition hover:bg-slate-50">
                <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">
                  #{item.courseId}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900">
                  {item.courseTitle}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-slate-700">
                  {item.studentCount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}