import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema } from "../schemas/auth.schema";

export const authRouter = Router();

authRouter.post("/login", validate(loginSchema, "body"), authController.login);