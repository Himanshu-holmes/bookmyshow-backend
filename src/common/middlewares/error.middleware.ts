import type { NextFunction, Request, Response } from "express";
import logger from "../utils/logger.js";
import { HttpError } from "../errors/http.errors.js";


export default function errorMiddleware(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
   logger.error("Unhandled error: %o", err);

   if (err instanceof HttpError) {
     // If it's one of our custom HTTP errors, use its status and message
     res.status(err.status).json({ message: err.message });
   } else {
     // For any other unexpected errors, send a generic 500 response
     res.status(500).json({ message: "An internal server error occurred." });
   }
}
