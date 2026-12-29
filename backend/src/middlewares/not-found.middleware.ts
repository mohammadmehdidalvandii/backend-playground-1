import { createAppError } from "../errors/app-error";
import type { ExpressHandler } from "../types/http.types";

export const notFoundHandler: ExpressHandler = (req, _res, next) => {
  next(
    createAppError(`Route not found: ${req.method} ${req.originalUrl}`, 404)
  );
};