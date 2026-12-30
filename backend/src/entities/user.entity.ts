import { EntitySchema } from "typeorm";
import type { User } from "../types/user.types";

export const UserEntity = new EntitySchema<User>({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: "increment",
    },
    email: {
      type: "varchar",
      length: 255,
      unique: true,
    },
    passwordHash: {
      name: "password_hash",
      type: "varchar",
      length: 255,
    },
  },
});