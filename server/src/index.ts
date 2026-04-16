import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { logVisit } from './analytics';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 5000;
export const prisma = new PrismaClient();

// Security and Utility Middlewares
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// Analytics Middleware
app.use(async (req: Request, res: Response, next: NextFunction) => {
  if (req.path.startsWith('/api') && req.method !== 'GET') {
    return next();
  }
  try {
    const userAgent = req.headers['user-agent'] || '';
    const ip = req.ip || req.socket.remoteAddress;
    await logVisit(req.path, ip?.toString(), userAgent);
  } catch (err) {
    console.error("Analytics error", err);
  }
  next();
});

// Basic Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', version: '1.0.0' });
});

// TODO: Import and use routes (auth, contact, projects, resume)

// Error Handler Middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Server running securely on port ${port}`);
});
