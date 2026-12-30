import { useEffect, useState } from "react";
import { getCoursesRequest } from "../features/courses/api/course.api";
import type { Course } from "../features/courses/types/course.types";
import {
  createEnrollmentRequest,
  deleteEnrollmentRequest,
  getEnrollmentsRequest,
} from "../features/enrollments/api/enrollment.api";
import { EnrollmentForm } from "../features/enrollments/components/EnrollmentForm";
import { EnrollmentList } from "../features/enrollments/components/EnrollmentList";
import type {
  Enrollment,
  EnrollmentPayload,
} from "../features/enrollments/types/enrollment.types";
import { getStudentsRequest } from "../features/students/api/student.api";
import type { Student } from "../features/students/types/student.types";

export function EnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
        const [enrollmentsRes, studentsRes, coursesRes] = await Promise.all([
          getEnrollmentsRequest(),
          getStudentsRequest(),
          getCoursesRequest(),
        ]);

        if (isMounted) {
          setEnrollments(
            Array.isArray(enrollmentsRes.data) ? enrollmentsRes.data : []
          );
          setStudents(Array.isArray(studentsRes.data) ? studentsRes.data : []);
          setCourses(Array.isArray(coursesRes.data) ? coursesRes.data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load enrollments"
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleCreateEnrollment(payload: EnrollmentPayload) {
    setIsSubmitting(true);
    try {
      const response = await createEnrollmentRequest(payload);
      const created = response.data;
      const enriched: Enrollment = {
        ...created,
        student:
          created.student ??
          students.find((s) => s.id === payload.studentId),
        course:
          created.course ?? courses.find((c) => c.id === payload.courseId),
      };
      setEnrollments((prev) => [...prev, enriched]);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteEnrollment(id: number) {
    try {
      setError(null);
      await deleteEnrollmentRequest(id);
      setEnrollments((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to remove enrollment"
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">Enrollments</h1>
          <p className="mt-1 text-sm text-slate-600">
            Enroll students into courses and manage active enrollments.
          </p>
        </header>

        <EnrollmentForm
          students={students}
          courses={courses}
          onSubmit={handleCreateEnrollment}
          isSubmitting={isSubmitting}
        />

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {isLoading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Loading enrollments...
          </div>
        ) : (
          <EnrollmentList
            enrollments={enrollments}
            onDelete={handleDeleteEnrollment}
          />
        )}
      </div>
    </main>
  );
}