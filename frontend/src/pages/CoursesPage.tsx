import { useEffect, useState } from "react";
import { getCoursesRequest } from "../features/courses/api/course.api";
import { CourseList } from "../features/courses/components/CourseList";
import type { Course } from "../features/courses/types/course.types";

export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchCourses() {
      try {
        const response = await getCoursesRequest();
        console.log("courses response:", response);
        if (isMounted) {
          setCourses(Array.isArray(response.data) ? response.data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load courses"
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Courses</h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse all available courses.
          </p>
        </header>

        {isLoading && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Loading courses...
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

        {!isLoading && !error && <CourseList courses={courses} />}
      </div>
    </main>
  );
}