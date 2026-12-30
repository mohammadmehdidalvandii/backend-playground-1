import { useEffect, useState } from "react";
import {
  createStudentRequest,
  deleteStudentRequest,
  getStudentsRequest,
} from "../features/students/api/student.api";
import { StudentForm } from "../features/students/components/StudentForm";
import { StudentList } from "../features/students/components/StudentList";
import type {
  Student,
  StudentPayload,
} from "../features/students/types/student.types";

export function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchStudents() {
      try {
        const response = await getStudentsRequest();
        if (isMounted) {
          setStudents(Array.isArray(response.data) ? response.data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load students"
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchStudents();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleCreateStudent(payload: StudentPayload) {
    setIsSubmitting(true);
    try {
      const response = await createStudentRequest(payload);
      setStudents((prev) => [...prev, response.data]);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteStudent(id: number) {
    try {
      setError(null);
      await deleteStudentRequest(id);
      setStudents((prev) => prev.filter((student) => student.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete student"
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">Students</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage enrolled students.
          </p>
        </header>

        <StudentForm
          onSubmit={handleCreateStudent}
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
            Loading students...
          </div>
        ) : (
          <StudentList students={students} onDelete={handleDeleteStudent} />
        )}
      </div>
    </main>
  );
}