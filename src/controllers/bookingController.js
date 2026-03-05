import mongoose from 'mongoose';
import { Booking } from '../models/Booking.js';
import ApiError from '../utils/ApiError.js';
import { createBooking, cancelBooking } from '../services/bookingService.js';

export const create = async (req, res) => {
  const { movieId, showtimeId, quantity } = req.body;
  const booking = await createBooking({
    userId: req.user.id,
    movieId,
    showtimeId,
    quantity: Number(quantity),
  });
  res.status(201).json({ booking });
};

export const getMine = async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id })
    .populate('movie')
    .sort({ createdAt: -1 });
  res.json({ data: bookings });
};

export const getById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) throw new ApiError(400, 'Invalid id');
  const booking = await Booking.findById(id).populate('movie');
  if (!booking) throw new ApiError(404, 'Booking not found');
  const isOwner = booking.user.toString() === req.user.id;
  const isAdmin = req.user.role === 'admin';
  if (!isOwner && !isAdmin) throw new ApiError(403, 'Forbidden');
  res.json({ booking });
};

export const cancel = async (req, res) => {
  const { id } = req.params;
  const updated = await cancelBooking({ bookingId: id, requester: req.user });
  res.json({ booking: updated });
};

export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate('user', 'name email')
    .populate('movie', 'title')
    .sort({ createdAt: -1 });

  res.json({ data: bookings });
};