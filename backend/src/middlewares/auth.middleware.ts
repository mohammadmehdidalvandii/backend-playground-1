import jwt, { type JwtPayload } from "jsonwebtoken";
import { createAppError } from "../errors/app-error";
import type { ExpressHandler } from "../types/http.types";
import type { AuthUserPayload } from "../types/user.types";

function extractBearerToken(authorization?: string): string | null {
  if (!authorization) {
    return null;
  }

  const [scheme, token] = authorization.split(" ");
  if (scheme !== "Bearer" || !token) {
    return null;
  }

  return token;
}

function isAuthPayload(decoded: string | JwtPayload): decoded is AuthUserPayload {
  return (
    typeof decoded === "object" &&
    decoded !== null &&
    typeof decoded.userId === "number" &&
    typeof decoded.email === "string"
  );
}

export const requireAuth: ExpressHandler = (req, res, next) => {
  const token = extractBearerToken(req.headers.authorization);
  if (!token) {
    throw createAppError("Authentication required", 401);
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw createAppError("JWT_SECRET is not configured", 500);
  }

  try {
    const decoded = jwt.verify(token, secret);
    if (!isAuthPayload(decoded)) {
      throw createAppError("Invalid token payload", 401);
    }

    res.locals.user = {
      userId: decoded.userId,
      email: decoded.email,
    } satisfies AuthUserPayload;

    next();
  } catch {
    throw createAppError("Invalid or expired token", 401);
  }
};