// src/controllers/upload.controller.ts
import { Request, Response } from 'express';

/**
 * @route   POST /api/upload
 * @desc    Upload a file to Cloudinary
 * @access  Public
 */
export const uploadFile = (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // `req.file.path` is the URL provided by multer-storage-cloudinary
    res.status(200).json({ url: req.file.path });
    
  } catch (error) {
    res.status(500).json({ 
      message: 'File upload error', 
      error: (error as Error).message 
    });
  }
};