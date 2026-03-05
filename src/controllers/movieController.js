import { Movie } from '../models/Movie.js';
import ApiError from '../utils/ApiError.js';

export const listMovies = async (req, res) => {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit || '10', 10), 1), 100);
  const q = (req.query.q || '').trim();

  const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
  const [data, total] = await Promise.all([
    Movie.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 }),
    Movie.countDocuments(filter),
  ]);
  res.json({ data, page, limit, total });
};

export const getMovie = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) throw new ApiError(404, 'Movie not found');
  res.json(movie);
};

export const createMovie = async (req, res) => {
  const { title, description, duration, showtimes = [] } = req.body;
  if (!title || !duration) throw new ApiError(400, 'title and duration are required');
  const normalizedShowtimes = showtimes.map((s) => ({
    startAt: new Date(s.startAt),
    totalSeats: s.totalSeats,
    availableSeats: s.availableSeats ?? s.totalSeats,
    screen: s.screen,
  }));
  const movie = await Movie.create({ title, description, duration, showtimes: normalizedShowtimes });
  res.status(201).json(movie);
};

export const updateMovie = async (req, res) => {
  const movie = await Movie.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!movie) throw new ApiError(404, 'Movie not found');
  res.json(movie);
};

export const deleteMovie = async (req, res) => {
  const movie = await Movie.findByIdAndDelete(req.params.id);
  if (!movie) throw new ApiError(404, 'Movie not found');
  res.status(204).send();
};
