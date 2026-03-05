import mongoose from 'mongoose';
import { BookingStatus } from '../utils/constants.js';

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
    showtimeId: { type: mongoose.Schema.Types.ObjectId, required: true },
    quantity: { type: Number, required: true, min: 1 },
    status: { type: String, enum: Object.values(BookingStatus), default: BookingStatus.Confirmed },
    price: { type: Number },
  },
  { timestamps: true }
);

export const Booking = mongoose.model('Booking', bookingSchema);
