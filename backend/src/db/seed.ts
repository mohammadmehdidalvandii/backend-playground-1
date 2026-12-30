import "reflect-metadata";
import argon2 from "argon2";
import { connectDatabase, disconnectDatabase } from "./connect";
import { AppDataSource } from "./data-source";
import { CourseEntity } from "../entities/course.entity";
import { EnrollmentEntity } from "../entities/enrollment.entity";
import { StudentEntity } from "../entities/student.entity";
import { UserEntity } from "../entities/user.entity";

const seedStudents = ["Sara", "Ali", "Reza"];

const seedCourses = [
  {
    title: "PostgreSQL Basics",
    description: "Relational modeling, SQL queries, and constraints.",
  },
  {
    title: "Node.js Backend",
    description: "Building layered APIs with Express and TypeScript.",
  },
];

const seedAdminUser = {
  email: "admin@example.com",
  password: "AdminPassword123!",
};

async function runSeed(): Promise<void> {
  await connectDatabase();

  const studentRepo = AppDataSource.getRepository(StudentEntity);
  const courseRepo = AppDataSource.getRepository(CourseEntity);
  const enrollmentRepo = AppDataSource.getRepository(EnrollmentEntity);
  const userRepo = AppDataSource.getRepository(UserEntity);

  const studentsByName = new Map<string, number>();

  for (const name of seedStudents) {
    let student = await studentRepo.findOneBy({ name });
    if (!student) {
      student = await studentRepo.save(studentRepo.create({ name }));
    }
    studentsByName.set(name, student.id);
  }

  const coursesByTitle = new Map<string, number>();

  for (const item of seedCourses) {
    let course = await courseRepo.findOneBy({ title: item.title });
    if (!course) {
      course = await courseRepo.save(courseRepo.create(item));
    } else if (course.description === null) {
      course.description = item.description;
      course = await courseRepo.save(course);
    }
    coursesByTitle.set(item.title, course.id);
  }

  const pairs: Array<[string, string]> = [
    ["Sara", "PostgreSQL Basics"],
    ["Sara", "Node.js Backend"],
    ["Ali", "PostgreSQL Basics"],
  ];

  for (const [studentName, courseTitle] of pairs) {
    const studentId = studentsByName.get(studentName);
    const courseId = coursesByTitle.get(courseTitle);

    if (studentId === undefined || courseId === undefined) {
      continue;
    }

    const exists = await enrollmentRepo.findOneBy({ studentId, courseId });
    if (!exists) {
      await enrollmentRepo.save(
        enrollmentRepo.create({ studentId, courseId })
      );
    }
  }

  const existingUser = await userRepo.findOneBy({ email: seedAdminUser.email });
  if (!existingUser) {
    const passwordHash = await argon2.hash(seedAdminUser.password);
    await userRepo.save(
      userRepo.create({
        email: seedAdminUser.email,
        passwordHash,
      })
    );
  }

  console.log("Seed completed successfully");
}

runSeed()
  .catch((error: unknown) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase();
  });