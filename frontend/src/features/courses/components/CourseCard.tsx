import type { Course } from "../types/course.types";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">{course.title}</h2>
        {course.price !== undefined && course.price !== null && (
          <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
            ${course.price}
          </span>
        )}
      </div>

      {course.description && (
        <p className="text-sm leading-relaxed text-slate-600">
          {course.description}
        </p>
      )}
    </article>
  );
}