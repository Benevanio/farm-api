import jsonLogger from 'node-json-logger';

type LogLevel = 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace' | 'none';

const VALID_LEVELS: LogLevel[] = ['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'none'];

const rawLevel = (process.env.LOG_LEVEL ?? 'info').toLowerCase();
const level: LogLevel = VALID_LEVELS.includes(rawLevel as LogLevel)
    ? (rawLevel as LogLevel)
    : 'info';

const logger = new jsonLogger({
    level,
    timestamp: true,
});

export { logger };

