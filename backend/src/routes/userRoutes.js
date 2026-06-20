import express from 'express';
import { body } from 'express-validator';
import { getProfile, updateProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadAvatar } from '../middleware/uploadMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.get('/profile', protect, getProfile);
router.put(
  '/profile',
  protect,
  uploadAvatar.single('avatar'),
  [
    body('email').optional().isEmail().normalizeEmail(),
    body('username').optional().trim().isLength({ min: 2 }),
    body('newPassword').optional().isLength({ min: 6 })
  ],
  validate,
  updateProfile
);

export default router;
