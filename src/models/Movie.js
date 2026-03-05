import mongoose from 'mongoose';

const showtimeSchema = new mongoose.Schema(
  {
    startAt: { type: Date, required: true },
    totalSeats: { type: Number, required: true, min: 0 },
    availableSeats: { type: Number, required: true, min: 0 },
    screen: { type: String },
  },
  { _id: true }
);

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String },
    duration: { type: Number, required: true, min: 1 },
    showtimes: { type: [showtimeSchema], default: [] },
  },
  { timestamps: true }
);

export const Movie = mongoose.model('Movie', movieSchema);
