import express from 'express';
import { body } from 'express-validator';
import {
  createNote,
  deleteNote,
  getNoteById,
  getNotes,
  searchNotes,
  updateNote
} from '../controllers/noteController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

const noteValidation = [
  body('title').trim().isLength({ min: 1, max: 120 }).withMessage('Title is required'),
  body('tags').optional().isArray().withMessage('Tags must be an array')
];

router.use(protect);
router.get('/search', searchNotes);
router.route('/').get(getNotes).post(noteValidation, validate, createNote);
router.route('/:id').get(getNoteById).put(noteValidation, validate, updateNote).delete(deleteNote);

export default router;
