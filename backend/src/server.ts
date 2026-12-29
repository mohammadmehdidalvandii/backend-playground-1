import "reflect-metadata";
import { app } from "./app";
import { connectDatabase } from "./db/connect";

const port = Number(process.env.PORT ?? 8000);

async function startServer(): Promise<void> {
  await connectDatabase();

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((error: unknown) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});