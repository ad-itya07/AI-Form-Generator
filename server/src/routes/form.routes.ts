// src/routes/form.routes.ts
import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { 
  generateForm,
  getFormByPublicId, 
  submitForm,        
  getUserForms,      
  getFormSubmissions 
} from '../controllers/form.controller';

const router = Router();

// --- Protected Routes (For the User Dashboard) ---
router.post('/generate', protect, generateForm);
router.get('/', protect, getUserForms); // Get all forms for a user
router.get('/:formId/submissions', protect, getFormSubmissions); // Get submissions for a form

// --- Public Routes (For the Live Form Link) ---
router.get('/public/:publicId', getFormByPublicId); // Get form schema
router.post('/public/:publicId/submit', submitForm); // Submit form data

export default router;