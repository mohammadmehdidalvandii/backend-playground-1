import { AppDataSource } from "../db/data-source";
import { EnrollmentEntity } from "../entities/enrollment.entity";
import type {
  EnrollmentReportFilter,
  EnrollmentReportRow,
} from "../types/report.types";

const getEnrollmentRepo = () => AppDataSource.getRepository(EnrollmentEntity);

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
};