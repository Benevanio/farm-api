import cors from 'cors';
import express from 'express';
import { setupSwagger } from './src/docs/swagger';
import { animalFarmRoutes } from './src/routes/animal.farm.routes';
import { employeeFarmRoutes } from './src/routes/employee.farm.routes';
import { userFarmRoutes } from './src/routes/user.farm.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', userFarmRoutes);
app.use('/api', employeeFarmRoutes);
app.use('/api', animalFarmRoutes);
setupSwagger(app);

export { app };
