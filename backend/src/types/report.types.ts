export interface EnrollmentReportFilter {
  studentId?: number;
}

export interface EnrollmentReportRow {
  enrollmentId: number;
  studentId: number;
  studentName: string;
  courseId: number;
  courseTitle: string;
}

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