// src/config/cloudinary.ts
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Configure storage for multer
export const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    return {
      folder: 'ai-form-uploads', // A folder name in your Cloudinary account
      allowed_formats: ['jpg', 'png', 'jpeg', 'gif'],
      // A unique public ID for the file
      public_id: `form-upload-${Date.now()}-${file.originalname}`,
    };
  },
});

export default cloudinary;