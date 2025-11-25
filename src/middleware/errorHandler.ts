import { Request, Response, NextFunction } from "express";
import { sendError } from "../utils/response";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Error:", err);

  if (err.name === "ValidationError") {
    return sendError(res, err.message, 400);
  }

  if (err.name === "CastError") {
    return sendError(res, "Invalid ID format", 400);
  }

  if (err.name === "MongoServerError" && (err as any).code === 11000) {
    return sendError(res, "Duplicate entry", 409);
  }

  const errorMessage = err.message || "Internal server error";
  const statusCode = errorMessage.includes("not found")
    ? 404
    : errorMessage.includes("already exists") ||
      errorMessage.includes("Invalid credentials")
    ? 400
    : 500;

  sendError(res, errorMessage, statusCode);
};
