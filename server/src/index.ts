// src/index.ts
import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';

// Import routes
import authRoutes from './routes/auth.routes';
import formRoutes from './routes/form.routes';
import uploadRoutes from './routes/upload.routes';


// --- Initial Setup ---
dotenv.config();
const app: Express = express();
const PORT = process.env.PORT || 5001;

// --- Connect to Database ---
connectDB();

// --- Middlewares ---
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- API Routes ---
app.use('/api/auth', authRoutes); // All auth routes will be prefixed with /api/auth
app.use('/api/forms', formRoutes);
app.use('/api/upload', uploadRoutes);

// --- Test Route ---
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Server is healthy! 🚀' });
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`[server]: Server is running at http://localhost:${PORT}`);
});