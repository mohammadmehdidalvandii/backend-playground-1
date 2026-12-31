import { AppDataSource } from "../db/data-source";
import { CourseEntity } from "../entities/course.entity";
import { EnrollmentEntity } from "../entities/enrollment.entity";
import { StudentEntity } from "../entities/student.entity";
import type {
  CourseEnrollmentSummary,
  EnrollmentReportFilter,
  EnrollmentReportRow,
  ReportsSummary,
} from "../types/report.types";

const getEnrollmentRepo = () => AppDataSource.getRepository(EnrollmentEntity);
const getStudentRepo = () => AppDataSource.getRepository(StudentEntity);
const getCourseRepo = () => AppDataSource.getRepository(CourseEntity);

export const reportRepository = {
  async getEnrollmentReport(
    filter?: EnrollmentReportFilter
  ): Promise<EnrollmentReportRow[]> {
    const query = getEnrollmentRepo()
      .createQueryBuilder("e")
      .innerJoin("e.student", "s")
      .innerJoin("e.course", "c")
      .select([
        'e.id AS "enrollmentId"',
        's.id AS "studentId"',
        's.name AS "studentName"',
        'c.id AS "courseId"',
        'c.title AS "courseTitle"',
      ])
      .orderBy("s.id", "ASC")
      .addOrderBy("c.id", "ASC");

    if (filter?.studentId !== undefined) {
      query.where("s.id = :studentId", { studentId: filter.studentId });
    }

    return query.getRawMany<EnrollmentReportRow>();
  },

  async getReportsSummary(): Promise<ReportsSummary> {
    const [
      totalStudents,
      totalCourses,
      totalEnrollments,
      courses,
      enrollmentCounts,
    ] = await Promise.all([
      getStudentRepo().count(),
      getCourseRepo().count(),
      getEnrollmentRepo().count(),
      getCourseRepo().find({ order: { id: "ASC" } }),
      getEnrollmentRepo()
        .createQueryBuilder("e")
        .innerJoin("e.course", "c")
        .select([
          'c.id AS "courseId"',
          'COUNT(e.id)::int AS "studentCount"',
        ])
        .groupBy("c.id")
        .getRawMany<{ courseId: number; studentCount: string | number }>(),
    ]);

    const countByCourseId = new Map<number, number>(
      enrollmentCounts.map((row) => [
        Number(row.courseId),
        Number(row.studentCount),
      ])
    );

    const courseSummaries: CourseEnrollmentSummary[] = courses.map((course) => ({
      courseId: course.id,
      courseTitle: course.title,
      studentCount: countByCourseId.get(course.id) ?? 0,
    }));

    return {
      totalStudents,
      totalCourses,
      totalEnrollments,
      courseSummaries,
    };
  },
};