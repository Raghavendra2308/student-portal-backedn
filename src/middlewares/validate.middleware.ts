import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { ApiError } from '../utils/ApiError';

export const validate =
  (schema: ZodSchema) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
      return next(
        new ApiError(400, 'Validation failed', parsed.error.flatten().fieldErrors)
      );
    }

    req.body = parsed.data;
    next();
  };
