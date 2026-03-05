import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { create, getMine, getById, cancel } from '../controllers/bookingController.js';

const router = Router();

router.use(authenticate); // protect all booking routes

router.post('/', asyncHandler(create));
router.get('/me', asyncHandler(getMine));
router.get('/:id', asyncHandler(getById));
router.delete('/:id', asyncHandler(cancel));

export default router;
