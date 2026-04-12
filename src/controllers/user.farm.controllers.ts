import { Request, Response } from 'express';
import { logger } from '../utils/logger';

interface AuthRequest extends Request {
  user?: { id: string };
}

export class UserFarmController {

    async createFarm(req: AuthRequest, res: Response): Promise<void> {
        try {
            const { name, location } = req.body as { name: string; location: string };
            if (!req.user) {
                logger.warn('Unauthorized attempt to create farm');
                res.status(401).json({ message: 'Unauthorized' });
                return;
            }
            logger.info('Farm created successfully', { name, location });
            res.status(201).json({ message: 'Farm created successfully', farm: { name, location } });
        } catch (error) {
            logger.error('Error creating farm', { error: error instanceof Error ? error.message : 'Unknown error' });
            res.status(500).json({ message: 'Error creating farm', error: error instanceof Error ? error.message : 'Unknown error' });
        }
    }

    async getFarms(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) {
                logger.warn('Unauthorized attempt to get farms');
                res.status(401).json({ message: 'Unauthorized' });
                return;
            }
            logger.info('Farms retrieved successfully');
            res.status(200).json({ farms: [] });
        } catch (error) {
            logger.error('Error retrieving farms', { error: error instanceof Error ? error.message : 'Unknown error' });
            res.status(500).json({ message: 'Error retrieving farms', error: error instanceof Error ? error.message : 'Unknown error' });
        }
    }
}