// src/routes/form.routes.ts
import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { generateForm } from '../controllers/form.controller';

const router = Router();

// @route   POST /api/forms/generate
// @desc    Generate a new form schema
// @access  Protected
router.post('/generate', protect, generateForm);

// We will add more routes here later (e.g., get forms, submit forms)

export default router;