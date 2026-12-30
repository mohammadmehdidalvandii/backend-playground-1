interface ReportStatsProps {
  totalStudents: number;
  totalCourses: number;
  totalEnrollments: number;
}

export function ReportStats({
  totalStudents,
  totalCourses,
  totalEnrollments,
}: ReportStatsProps) {
  const stats = [
    { label: "Total Students", value: totalStudents },
    { label: "Total Courses", value: totalCourses },
    { label: "Total Enrollments", value: totalEnrollments },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm font-medium text-slate-500">{stat.label}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}