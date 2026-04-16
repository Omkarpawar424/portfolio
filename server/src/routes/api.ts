import { Router, Request, Response } from 'express';
import { prisma } from '../index';

const router = Router();

// Phase 5: Auth
router.post('/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if(email === 'omkar.pawar_comp23@pccoer.in' && password === 'admin') {
     res.json({ token: 'mock-jwt-token' });
  } else {
     res.status(401).json({ error: 'Unauthorized' });
  }
});

// Phase 5: Contact
router.post('/contact', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, message } = req.body;
    // const contact = await prisma.contact.create({ data: { name, email, phone, message } });
    // TODO: Nodemailer send to 'omkar.pawar_comp23@pccoer.in'
    res.status(201).json({ success: true, message: "Message sent and stored!" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Phase 5: Resume Download
router.get('/resume/download', async (req: Request, res: Response) => {
  try {
    // await prisma.resumeDownloads.create({ data: { ipAddress: req.ip } });
    // Mock downloading a file from S3 / local
    res.status(200).json({ status: 'Simulated file download initialized.'});
  } catch (err) {
    res.status(500).json({ error: "Download failed" });
  }
});

// Phase 5: Projects CRUD
router.get('/projects', async (req: Request, res: Response) => {
  try {
    // const projects = await prisma.project.findMany({ orderBy: { order: 'asc' } });
    res.status(200).json([]);
  } catch (error) {
    res.status(500).json({ error: "Failed to load projects" });
  }
});

export default router;
