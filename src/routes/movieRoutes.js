import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { listMovies, getMovie, createMovie, updateMovie, deleteMovie } from '../controllers/movieController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', asyncHandler(listMovies));
router.get('/:id', asyncHandler(getMovie));

// Admin-only routes
router.post('/', authenticate, authorizeRoles('admin'), asyncHandler(createMovie));
router.patch('/:id', authenticate, authorizeRoles('admin'), asyncHandler(updateMovie));
router.delete('/:id', authenticate, authorizeRoles('admin'), asyncHandler(deleteMovie));

export default router;
