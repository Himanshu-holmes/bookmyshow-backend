import { plainToInstance } from "class-transformer";
import { validate, ValidationError } from "class-validator";
import type { Request, Response, NextFunction, RequestHandler } from "express";
import { HttpError } from "../errors/http.errors.js"

type RequestProperty = "body" | "query" | "params";

/**
 * Middleware to validate the request body against a DTO class.
 * @param type The DTO class to validate against (e.g., CreateMovieDto).
 * @param skipMissingProperties If true, it allows properties to be missing (useful for UPDATE/PATCH).
 * @returns An Express RequestHandler.
 */
export function validationMiddleware(
  type: any,
  property: RequestProperty,
  skipMissingProperties = false
): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    // 1. Transform the plain js object from the request body into instance of the DTO class
    const dto = plainToInstance(type, req[property]);

    // 2. Validate the DTO instance using class-validator
    validate(dto, { skipMissingProperties }).then(
      (errors: ValidationError[]) => {
        if (errors.length > 0) {
          // 3. if there are errors, format them into readable message
          const message = errors.map((error: ValidationError) =>
            Object.values(error.constraints || {})
          ).join(', ');
          next(new HttpError(400,message))
        }else{
                // 4. If no errors, attach the validated dto to req.validated and proceed
             req.validated = {
               ...req.validated,
               [property]: dto,
             };
          next();
        }
      }
    );
  };
}

// Add a declaration to Express's Request type to include our custom property
declare global {
  namespace Express {
    interface Request {
      validated?: {
        body?: any;
        query?: any;
        params?: any;
      }
    }
  }
}
