import express from "express";
import morgan from "morgan";
import { requireAuth } from "./middlewares/auth.middleware";
import { errorHandler } from "./middlewares/error.middleware";
import { notFoundHandler } from "./middlewares/not-found.middleware";
import { authRouter } from "./routes/auth.routes";
import { courseRouter } from "./routes/course.routes";
import { enrollmentRouter } from "./routes/enrollment.routes";
import { reportRouter } from "./routes/report.routes";
import { studentRouter } from "./routes/student.routes";
import type { ExpressHandler } from "./types/http.types";

export const app = express();

app.use(morgan("dev"));
app.use(express.json());

const healthHandler: ExpressHandler = (_req, res) => {
  res.status(200).json({ status: "ok" });
};

// Public routes
app.get("/health", healthHandler);
app.use("/auth", authRouter);
app.use("/courses", courseRouter);

// Protected routes
app.use("/students", requireAuth, studentRouter);
app.use("/enrollments", requireAuth, enrollmentRouter);
app.use("/reports", requireAuth, reportRouter);

// Must be registered after all routes
app.use(notFoundHandler);
app.use(errorHandler);