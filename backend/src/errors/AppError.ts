export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";
  }
}

export interface ErrorResponse {
  error: string;
}

export function formatErrorResponse(message: string): ErrorResponse {
  return { error: message };
}
