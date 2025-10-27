// src/routes/upload.routes.ts
import { Router } from 'express';
import multer from 'multer';
import { storage } from '../config/cloudinary';
import { uploadFile } from '../controllers/upload.controller';

const router = Router();
const upload = multer({ storage: storage }); // Use our Cloudinary storage

// @route   POST /api/upload
// 'file' is the field name the frontend will use in its FormData
router.post('/', upload.single('file'), uploadFile);

export default router;