import express from 'express';
import { body } from 'express-validator';
import { createCategory, getCategories } from '../controllers/categoryController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.use(protect);
router.route('/').get(getCategories).post(body('name').trim().notEmpty(), validate, createCategory);

export default router;
