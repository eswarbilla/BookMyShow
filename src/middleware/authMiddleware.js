import jwt from 'jsonwebtoken';
import ApiError from '../utils/ApiError.js';
import { env } from '../config/env.js';
import { TokenBlacklist } from '../models/TokenBlacklist.js';

export const authenticate = async (req, res, next) => {
  try {
    const header = req.headers['authorization'] || req.headers['Authorization'];
    if (!header || !header.startsWith('Bearer ')) {
      throw new ApiError(401, 'Authorization header missing or malformed');
    }
    const token = header.split(' ')[1];
    let decoded;
    try {
      decoded = jwt.verify(token, env.jwt.secret);
    } catch (e) {
      throw new ApiError(401, 'Invalid or expired token');
    }

    if (env.useBlacklist) {
      const jti = decoded.jti || token; // jti preferred; fallback token
      const blacklisted = await TokenBlacklist.findOne({ jti }).lean();
      if (blacklisted) throw new ApiError(401, 'Token revoked');
    }

    req.user = { id: decoded.sub, role: decoded.role, email: decoded.email };
    next();
  } catch (err) {
    next(err);
  }
};

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user) return next(new ApiError(401, 'Unauthorized'));
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'Forbidden'));
  return next();
};
