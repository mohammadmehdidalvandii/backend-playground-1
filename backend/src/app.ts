import express from "express";
import morgan from "morgan";
import { errorHandler } from "./middlewares/error.middleware";
import { notFoundHandler } from "./middlewares/not-found.middleware";
import { studentRouter } from "./routes/student.routes";
import type { ExpressHandler } from "./types/http.types";

export const app = express();

app.use(morgan("dev"));
app.use(express.json());

const healthHandler: ExpressHandler = (_req, res) => {
  res.status(200).json({ status: "ok" });
};

app.get("/health", healthHandler);
app.use("/students", studentRouter);

// Must be registered after all routes
app.use(notFoundHandler);
app.use(errorHandler);