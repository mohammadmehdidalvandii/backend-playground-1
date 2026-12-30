export interface CourseEnrollmentSummary {
  courseId: number;
  courseTitle: string;
  studentCount: number;
}

export interface ReportsSummary {
  totalStudents: number;
  totalCourses: number;
  totalEnrollments: number;
  courseSummaries: CourseEnrollmentSummary[];
}

export interface ReportsResponse {
  data: ReportsSummary;
}