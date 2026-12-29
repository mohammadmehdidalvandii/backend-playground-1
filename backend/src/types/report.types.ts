export type EnrollmentReportRow = {
  enrollmentId: number;
  studentId: number;
  studentName: string;
  courseId: number;
  courseTitle: string;
};

export type EnrollmentReportFilter = {
  studentId?: number;
};