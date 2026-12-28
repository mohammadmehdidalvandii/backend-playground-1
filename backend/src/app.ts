import express from "express";
import { studentRouter } from "./routes/student.routes";
import type { ExpressHandler } from "./types/http.types";
import morgan from "morgan";

export const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

app.use(morgan("dev"));

const healthHandler: ExpressHandler = (_req, res) => {
  res.status(200).json({ status: "ok" });
};

app.get("/health", healthHandler);
app.use("/students", studentRouter);