import { type FormEvent, useState } from "react";
import type { Course } from "../../courses/types/course.types";
import type { Student } from "../../students/types/student.types";
import type { EnrollmentPayload } from "../types/enrollment.types";

interface EnrollmentFormProps {
  students: Student[];
  courses: Course[];
  onSubmit: (payload: EnrollmentPayload) => Promise<void>;
  isSubmitting?: boolean;
}

export function EnrollmentForm({
  students,
  courses,
  onSubmit,
  isSubmitting = false,
}: EnrollmentFormProps) {
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!studentId || !courseId) {
      setError("Please select both a student and a course.");
      return;
    }

    try {
      await onSubmit({
        studentId: Number(studentId),
        courseId: Number(courseId),
      });
      setStudentId("");
      setCourseId("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create enrollment"
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="mb-4 text-base font-semibold text-slate-900">
        New Enrollment
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enrollment-student"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Student
          </label>
          <select
            id="enrollment-student"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">Select a student...</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name} ({student.email})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enrollment-course"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Course
          </label>
          <select
            id="enrollment-course"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">Select a course...</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Enrolling..." : "Enroll Student"}
        </button>
      </div>
    </form>
  );
}