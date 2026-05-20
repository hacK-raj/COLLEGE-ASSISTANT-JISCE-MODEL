import axios from 'axios';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

export async function askRagService(payload) {
  const { data } = await axios.post(`${AI_SERVICE_URL}/chat`, payload, { timeout: 120000 });
  return data;
}

export async function indexDataset(filePath) {
  const { data } = await axios.post(`${AI_SERVICE_URL}/index`, { path: filePath }, { timeout: 120000 });
  return data;
}
