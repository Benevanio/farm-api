import { Router } from 'express';
import { validate } from '../middleware/validate';
import { animalModel } from '../model/animal.model';
import { logger } from '../utils/logger';
import { animalSchema } from '../validators/animal.schema.validator';

const router = Router();

router.post('/animals', validate(animalSchema), async (req, res) => {
  try {
    const animal = new animalModel(req.body);
    await animal.save();
    logger.info('Animal created', { id: animal._id, tagId: animal.tagId });
    res.status(201).json(animal);
  } catch (error) {
    logger.error('Error creating animal', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

router.get('/animals', async (_req, res) => {
  try {
    const animals = await animalModel.find().sort({ createdAt: -1 });
    res.status(200).json(animals);
  } catch (error) {
    logger.error('Error listing animals', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(500).json({ error: 'Error listing animals' });
  }
});

router.get('/animals/:id', async (req, res) => {
  try {
    const animal = await animalModel.findById(req.params.id);

    if (!animal) {
      res.status(404).json({ error: 'Animal not found' });
      return;
    }

    res.status(200).json(animal);
  } catch (error) {
    logger.error('Error getting animal', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: 'Invalid animal id' });
  }
});

router.put('/animals/:id', validate(animalSchema), async (req, res) => {
  try {
    const animal = await animalModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!animal) {
      res.status(404).json({ error: 'Animal not found' });
      return;
    }

    logger.info('Animal updated', { id: animal._id, tagId: animal.tagId });
    res.status(200).json(animal);
  } catch (error) {
    logger.error('Error updating animal', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

router.delete('/animals/:id', async (req, res) => {
  try {
    const animal = await animalModel.findByIdAndDelete(req.params.id);

    if (!animal) {
      res.status(404).json({ error: 'Animal not found' });
      return;
    }

    logger.info('Animal deleted', { id: animal._id, tagId: animal.tagId });
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting animal', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: 'Invalid animal id' });
  }
});

export { router as animalFarmRoutes };
