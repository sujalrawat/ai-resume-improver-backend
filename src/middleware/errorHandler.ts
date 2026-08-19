import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";

export class AppError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}
export const notFound: RequestHandler = (_req, _res, next) =>
  next(new AppError(404, "NOT_FOUND", "The requested endpoint was not found."));
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError)
    return res
      .status(400)
      .json({
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: error.issues[0]?.message || "Please check your input.",
        },
      });
  if (error?.type === "entity.too.large")
    return res
      .status(413)
      .json({
        success: false,
        error: {
          code: "PAYLOAD_TOO_LARGE",
          message: "The submitted content is too large.",
        },
      });
  const status = error instanceof AppError ? error.status : 500;
  const code = error instanceof AppError ? error.code : "INTERNAL_ERROR";
  const message =
    error instanceof AppError
      ? error.message
      : "Something went wrong. Please try again.";
  if (status >= 500)
    console.error(
      `[${code}] ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  return res.status(status).json({ success: false, error: { code, message } });
};
