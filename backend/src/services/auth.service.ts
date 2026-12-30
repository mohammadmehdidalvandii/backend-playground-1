import argon2 from "argon2";
import jwt, { type SignOptions } from "jsonwebtoken";
import { createAppError } from "../errors/app-error";
import { userRepository } from "../repositories/user.repository";
import type { LoginInput } from "../schemas/auth.schema";
import type { AuthUserPayload } from "../types/user.types";

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw createAppError("JWT_SECRET is not configured", 500);
  }
  return secret;
}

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

    const expiresIn = (process.env.JWT_EXPIRES_IN ??
      "1h") as SignOptions["expiresIn"];

    const accessToken = jwt.sign(payload, getJwtSecret(), { expiresIn });

    return { accessToken, user: payload };
  },
};