import { NextFunction, Request, Response } from "express";
import { AppError, formatErrorResponse } from "../errors/AppError";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json(formatErrorResponse(err.message));
    return;
  }

  console.error(err);
  res.status(500).json(formatErrorResponse("Internal server error"));
}
