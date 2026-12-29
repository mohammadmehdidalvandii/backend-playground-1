import type { z } from "zod";
import { createAppError } from "../errors/app-error";
import type { ExpressHandler } from "../types/http.types";

type RequestPart = "body" | "params" | "query";

export function validate(
  schema: z.ZodTypeAny,
  part: RequestPart = "body"
): ExpressHandler {
  return (req, res, next) => {
    const parsed = schema.safeParse(req[part]);

    if (!parsed.success) {
      next(
        createAppError(
          `Validation failed for ${part}`,
          422,
          parsed.error.flatten().fieldErrors
        )
      );
      return;
    }

    // In Express 5, req.query is read-only (getter), so store validated query/params in res.locals
    if (part === "body") {
      req.body = parsed.data;
    } else {
      res.locals[part] = parsed.data;
    }

    next();
  };
}