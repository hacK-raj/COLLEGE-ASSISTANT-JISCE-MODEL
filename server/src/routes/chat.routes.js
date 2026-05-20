import express from 'express';
import ChatMessage from '../models/ChatMessage.js';
import { askRagService } from '../services/aiClient.js';

const router = express.Router();
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.post('/', asyncHandler(async (req, res) => {
  const { query, sessionId = 'default', history = [] } = req.body;
  if (!query?.trim()) {
    return res.status(400).json({ message: 'Query is required.' });
  }

  await ChatMessage.create({ sessionId, role: 'user', content: query });

  const result = await askRagService({ query, sessionId, history });
  const assistantMessage = await ChatMessage.create({
    sessionId,
    role: 'assistant',
    content: result.answer,
    confidence: result.confidence,
    sources: result.sources || [],
  });

  res.json({
    answer: assistantMessage.content,
    confidence: assistantMessage.confidence,
    sources: assistantMessage.sources,
    restricted: result.restricted || false,
  });
}));

export default router;
