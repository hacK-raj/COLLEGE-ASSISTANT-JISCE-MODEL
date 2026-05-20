import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import chatRoutes from './routes/chat.routes.js';
import adminRoutes from './routes/admin.routes.js';
import historyRoutes from './routes/history.routes.js';

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../..');

app.use(cors({ origin: true }));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(path.join(rootDir, process.env.UPLOAD_DIR || 'server/uploads')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'jisce-assistant-api' });
});

app.use('/api/chat', chatRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/admin', adminRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: error.message || 'Server error' });
});

const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jisce_assistant';

mongoose
  .connect(mongoUri)
  .then(() => {
    app.listen(port, () => console.log(`JISCE backend running at http://localhost:${port}`));
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
