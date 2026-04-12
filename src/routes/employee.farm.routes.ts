import { Router } from 'express';
import { validate } from '../middleware/validate';
import { employeeModel } from '../model/employee.model';
import { logger } from '../utils/logger';
import { employeeSchema } from '../validators/employee.schema.validator';

const router = Router();

router.post('/employees', validate(employeeSchema), async (req, res) => {
  try {
    const employee = new employeeModel(req.body);
    await employee.save();
    logger.info('Employee created', { id: employee._id });
    res.status(201).json(employee);
  } catch (error) {
    logger.error('Error creating employee', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

router.get('/employees', async (_req, res) => {
  try {
    const employees = await employeeModel.find().sort({ createdAt: -1 });
    res.status(200).json(employees);
  } catch (error) {
    logger.error('Error listing employees', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(500).json({ error: 'Error listing employees' });
  }
});

router.get('/employees/:id', async (req, res) => {
  try {
    const employee = await employeeModel.findById(req.params.id);

    if (!employee) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }

    res.status(200).json(employee);
  } catch (error) {
    logger.error('Error getting employee', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: 'Invalid employee id' });
  }
});

router.put('/employees/:id', validate(employeeSchema), async (req, res) => {
  try {
    const employee = await employeeModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!employee) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }

    logger.info('Employee updated', { id: employee._id });
    res.status(200).json(employee);
  } catch (error) {
    logger.error('Error updating employee', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

router.delete('/employees/:id', async (req, res) => {
  try {
    const employee = await employeeModel.findByIdAndDelete(req.params.id);

    if (!employee) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }

    logger.info('Employee deleted', { id: employee._id });
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting employee', { error: error instanceof Error ? error.message : 'Unknown error' });
    res.status(400).json({ error: 'Invalid employee id' });
  }
});

export { router as employeeFarmRoutes };
