import { NextFunction, Request, Response } from 'express';
import { ObjectSchema } from 'joi';

export const validate =
  (schema: ObjectSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      res.status(422).json({
        message: 'Validation error',
        details: error.details.map((d) => d.message),
      });
      return;
    }

    req.body = value;
    next();
  };
