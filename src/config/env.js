import dotenv from 'dotenv';

dotenv.config();

const required = (key, fallback = undefined) => {
  const val = process.env[key] ?? fallback;
  if (val === undefined || val === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return val;
};

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '4000', 10),
  mongoUri: required('MONGO_URI', 'mongodb://localhost:27017/movie_booking'),
  jwt: {
    secret: required('JWT_SECRET', 'dev_secret_change_me'),
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  },
  useBlacklist: (process.env.USE_BLACKLIST || 'false').toLowerCase() === 'true',
  logLevel: process.env.LOG_LEVEL || 'info',
};
