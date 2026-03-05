import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';

export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (password, hash) => bcrypt.compare(password, hash);

export const signToken = (payload, options = {}) => {
  const base = { ...payload };
  return jwt.sign(base, env.jwt.secret, { expiresIn: env.jwt.expiresIn, ...options });
};

export const verifyToken = (token) => jwt.verify(token, env.jwt.secret);
