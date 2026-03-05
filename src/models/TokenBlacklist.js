import mongoose from 'mongoose';

const tokenBlacklistSchema = new mongoose.Schema(
  {
    jti: { type: String, required: true, unique: true, index: true },
    exp: { type: Date, required: true },
  },
  { timestamps: true }
);

tokenBlacklistSchema.index({ exp: 1 }, { expireAfterSeconds: 0 });

export const TokenBlacklist = mongoose.model('TokenBlacklist', tokenBlacklistSchema);
