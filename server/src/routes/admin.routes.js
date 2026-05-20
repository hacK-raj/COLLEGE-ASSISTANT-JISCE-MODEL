import express from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import Document from '../models/Document.js';
import { indexDataset } from '../services/aiClient.js';

const router = express.Router();
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const uploadDir = path.resolve(process.env.UPLOAD_DIR || 'server/uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`),
  }),
});

router.post('/upload', upload.single('dataset'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Dataset file is required.' });

  const indexed = await indexDataset(req.file.path);
  const doc = await Document.create({
    title: req.body.title || req.file.originalname,
    filename: req.file.filename,
    path: req.file.path,
    mimeType: req.file.mimetype,
    chunks: indexed.chunks || 0,
  });

  res.json({ documentId: doc._id, chunks: doc.chunks });
}));

export default router;
