import { AppDataSource } from "./data-source";

export async function connectDatabase(): Promise<void> {
  if (AppDataSource.isInitialized) {
    return;
  }

  await AppDataSource.initialize();
  console.log("Database connected");
}

export async function disconnectDatabase(): Promise<void> {
  if (!AppDataSource.isInitialized) {
    return;
  }

  await AppDataSource.destroy();
  console.log("Database disconnected");
}