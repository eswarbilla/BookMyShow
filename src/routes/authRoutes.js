import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { login, signup, logout } from '../controllers/authController.js';

const router = Router();

router.post('/signup', asyncHandler(signup));
router.post('/login', asyncHandler(login));
router.post('/logout', asyncHandler(logout));

export default router;
