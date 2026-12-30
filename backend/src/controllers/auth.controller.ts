import type { LoginInput } from "../schemas/auth.schema";
import { authService } from "../services/auth.service";
import type { ExpressHandler } from "../types/http.types";

const login: ExpressHandler = async (req, res) => {
  const input = req.body as LoginInput;
  const result = await authService.login(input);
  res.status(200).json({ data: result });
};

export const authController = {
  login,
};