import mongoose from 'mongoose';
import { logger } from './logger';

export const connectDB = async (): Promise<void> => {
  let uri: string;

  if (process.env.NODE_ENV !== 'production') {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    const mongoServer = await MongoMemoryServer.create();
    uri = mongoServer.getUri();
    logger.info('Using in-memory MongoDB', { uri });
  } else {
    const envUri = process.env.MONGODB_URI;
    if (!envUri) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }
    uri = envUri;
  }

  await mongoose.connect(uri);
  logger.info('MongoDB connected');
};
