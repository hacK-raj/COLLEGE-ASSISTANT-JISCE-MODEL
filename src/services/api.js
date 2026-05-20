const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed: ${response.status}`);
  }
  return data;
}

export function askCollegeAssistant(payload) {
  return request('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function getChatHistory(sessionId) {
  return request(`/history/${sessionId}`).then((data) => data.messages || []);
}

export function uploadDataset(file, title) {
  const formData = new FormData();
  formData.append('dataset', file);
  formData.append('title', title || file.name);
  return request('/admin/upload', {
    method: 'POST',
    body: formData,
  });
}
