// Synthetic fixture. Jobs go on a Redis list the worker reads.
import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);
export const enqueue = (type, payload) => redis.lpush('jobs', JSON.stringify({ type, payload }));
