import argon2 from "argon2";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import { createAppError } from "../errors/app-error";
import { userRepository } from "../repositories/user.repository";
import type { LoginInput } from "../schemas/auth.schema";
import type { AuthUserPayload } from "../types/user.types";

export const authService = {
  async login(
    input: LoginInput
  ): Promise<{ accessToken: string; user: AuthUserPayload }> {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw createAppError("Invalid email or password", 401);
    }

    const isValid = await argon2.verify(user.passwordHash, input.password);
    if (!isValid) {
      throw createAppError("Invalid email or password", 401);
    }

    const payload: AuthUserPayload = {
      userId: user.id,
      email: user.email,
    };

    const expiresIn = env.JWT_EXPIRES_IN as SignOptions["expiresIn"];
    const accessToken = jwt.sign(payload, env.JWT_SECRET, { expiresIn });

    return { accessToken, user: payload };
  },
};