import type { Enrollment } from "../types/enrollment.types";

interface EnrollmentListProps {
  enrollments: Enrollment[];
  onDelete?: (id: number) => void;
}

export function EnrollmentList({
  enrollments,
  onDelete,
}: EnrollmentListProps) {
  if (enrollments.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        No enrollments found yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Course</th>
              {onDelete && <th className="px-5 py-3 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {enrollments.map((enrollment) => (
              <tr key={enrollment.id} className="transition hover:bg-slate-50">
                <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">
                  #{enrollment.id}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900">
                  {enrollment.student?.name ?? `Student #${enrollment.studentId}`}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                  {enrollment.course?.title ?? `Course #${enrollment.courseId}`}
                </td>
                {onDelete && (
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(enrollment.id)}
                      className="rounded-lg px-2.5 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}