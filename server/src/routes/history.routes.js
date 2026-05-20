import express from 'express';
import ChatMessage from '../models/ChatMessage.js';

const router = express.Router();
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/:sessionId', asyncHandler(async (req, res) => {
  const messages = await ChatMessage.find({ sessionId: req.params.sessionId })
    .sort({ createdAt: 1 })
    .limit(80)
    .lean();
  res.json({ messages });
}));

export default router;
