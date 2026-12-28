import express from "express";
import type { ExpressHandler } from "./types/http.types";

export const app = express();

const healthHandler: ExpressHandler = (_req, res) => {
  res.status(200).json({ status: "ok" });
};

app.get("/health", healthHandler);