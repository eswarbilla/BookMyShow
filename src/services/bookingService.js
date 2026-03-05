import mongoose from 'mongoose';
import { Movie } from '../models/Movie.js';
import { Booking } from '../models/Booking.js';
import ApiError from '../utils/ApiError.js';
import { BookingStatus } from '../utils/constants.js';

export const createBooking = async ({ userId, movieId, showtimeId, quantity }) => {
  if (!mongoose.isValidObjectId(movieId) || !mongoose.isValidObjectId(showtimeId)) {
    throw new ApiError(400, 'Invalid movieId or showtimeId');
  }
  if (quantity <= 0) throw new ApiError(400, 'Quantity must be at least 1');

  const updateRes = await Movie.updateOne(
    {
      _id: movieId,
      'showtimes._id': showtimeId,
      'showtimes.availableSeats': { $gte: quantity },
    },
    { $inc: { 'showtimes.$.availableSeats': -quantity } }
  );

  if (!updateRes.matchedCount) {
    throw new ApiError(404, 'Movie or showtime not found');
  }
  if (!updateRes.modifiedCount) {
    throw new ApiError(409, 'Insufficient seats');
  }

  const booking = await Booking.create({
    user: userId,
    movie: movieId,
    showtimeId,
    quantity,
    status: BookingStatus.Confirmed,
  });

  return booking;
};

export const cancelBooking = async ({ bookingId, requester }) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new ApiError(404, 'Booking not found');
  const isOwner = booking.user.toString() === requester.id;
  const isAdmin = requester.role === 'admin';
  if (!isOwner && !isAdmin) throw new ApiError(403, 'Forbidden');
  if (booking.status === BookingStatus.Cancelled) throw new ApiError(400, 'Already cancelled');

  const updateRes = await Movie.updateOne(
    { _id: booking.movie, 'showtimes._id': booking.showtimeId },
    { $inc: { 'showtimes.$.availableSeats': booking.quantity } }
  );
  if (!updateRes.modifiedCount) throw new ApiError(500, 'Failed to restore seats');

  booking.status = BookingStatus.Cancelled;
  await booking.save();
  return booking;
};
