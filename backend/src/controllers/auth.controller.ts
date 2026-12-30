import type { LoginInput } from "../schemas/auth.schema";
import { authService } from "../services/auth.service";
import type { ExpressHandler } from "../types/http.types";

const login: ExpressHandler = async (_req, res) => {
  const input = res.locals.body as LoginInput;
  const result = await authService.login(input);
  res.status(200).json({ data: result });
};

export const authController = {
  login,
};