import { ILike } from "typeorm";
import { AppDataSource } from "../db/data-source";
import { StudentEntity } from "../entities/student.entity";
import type {
  CreateStudentInput,
  UpdateStudentInput,
} from "../schemas/student.schema";
import type { Student, StudentQueryFilter } from "../types/student.types";

const getRepo = () => AppDataSource.getRepository(StudentEntity);

export const studentRepository = {
  async findAll(filter?: StudentQueryFilter): Promise<Student[]> {
    const repo = getRepo();
    if (!filter?.name) {
      return repo.find({ order: { id: "ASC" } });
    }

    return repo.find({
      where: { name: ILike(`%${filter.name}%`) },
      order: { id: "ASC" },
    });
  },

  async findById(id: number): Promise<Student | null> {
    return getRepo().findOneBy({ id });
  },

  async create(input: CreateStudentInput): Promise<Student> {
    const repo = getRepo();
    const student = repo.create({ name: input.name });
    return repo.save(student);
  },

  async update(
    id: number,
    input: UpdateStudentInput
  ): Promise<Student | null> {
    const repo = getRepo();
    const student = await repo.findOneBy({ id });
    if (!student) {
      return null;
    }

    if (input.name !== undefined) {
      student.name = input.name;
    }

    return repo.save(student);
  },

  async delete(id: number): Promise<boolean> {
    const result = await getRepo().delete({ id });
    return (result.affected ?? 0) > 0;
  },
};