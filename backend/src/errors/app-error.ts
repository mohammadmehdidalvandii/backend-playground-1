export type AppError = Error & {
  statusCode: number;
  details?: unknown;
  isAppError: true;
};

export function createAppError(
  message: string,
  statusCode = 500,
  details?: unknown
): AppError {
  const error = new Error(message) as AppError;
  error.statusCode = statusCode;
  error.details = details;
  error.isAppError = true;
  return error;
}

export function isAppError(error: unknown): error is AppError {
  return (
    error instanceof Error &&
    "isAppError" in error &&
    error.isAppError === true
  );
}