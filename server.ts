import 'dotenv/config';
import { app } from './app';
import { connectDB } from './src/utils/db';
import { logger } from './src/utils/logger';

const PORT = Number(process.env.PORT) || 3000;

const start = async (): Promise<void> => {
  await connectDB();
  app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
  });
};

start().catch((error) => {
  logger.error('Failed to start server', { error: error instanceof Error ? error.message : 'Unknown error' });
  process.exit(1);
});
