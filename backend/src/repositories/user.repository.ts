import { AppDataSource } from "../db/data-source";
import { UserEntity } from "../entities/user.entity";
import type { User } from "../types/user.types";

const getRepo = () => AppDataSource.getRepository(UserEntity);

export const userRepository = {
  async findByEmail(email: string): Promise<User | null> {
    return getRepo().findOneBy({ email });
  },
};