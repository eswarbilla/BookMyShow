import { User } from '../models/User.js';
import { hashPassword, comparePassword, signToken } from '../services/authService.js';
import ApiError from '../utils/ApiError.js';
import { env } from '../config/env.js';
import { TokenBlacklist } from '../models/TokenBlacklist.js';

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) throw new ApiError(400, 'name, email and password are required');
  const exists = await User.findOne({ email });
  if (exists) throw new ApiError(409, 'Email already in use');
  const passwordHash = await hashPassword(password);
  const user = await User.create({ name, email, passwordHash });
  return res.status(201).json({ user: user.toSafeJSON() });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new ApiError(400, 'email and password are required');
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, 'Invalid credentials');
  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) throw new ApiError(401, 'Invalid credentials');

  const token = signToken({ sub: user._id.toString(), role: user.role, email: user.email });
  return res.json({ token: `Bearer ${token}`, user: user.toSafeJSON() });
};

export const logout = async (req, res) => {
  const header = req.headers['authorization'] || req.headers['Authorization'];
  if (!header || !header.startsWith('Bearer ')) return res.status(204).send();
  const token = header.split(' ')[1];

  if (env.useBlacklist) {
    try {
      const decoded = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
      const jti = decoded.jti || token;
      const expSec = decoded.exp;
      if (expSec) {
        const expDate = new Date(expSec * 1000);
        await TokenBlacklist.create({ jti, exp: expDate });
      }
    } catch (e) {
      // ignore parsing errors; treat as client-side logout
    }
  }

  return res.status(204).send();
};
