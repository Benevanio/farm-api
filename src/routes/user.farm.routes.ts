import { Router } from 'express';
import { validate } from '../middleware/validate';
import { userModel } from '../model/user.model';
import { logger } from '../utils/logger';
import { userSchema } from '../validators/user.schema.validator';

const router = Router();

router.post('/users', validate(userSchema), async (req, res) => {
  try {
    const user = new userModel(req.body);
    await user.save();
    logger.info('User created', { id: user._id });
    res.status(201).json(user);
  } catch (error) {
    logger.error('Error creating user', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

export { router as userFarmRoutes };
