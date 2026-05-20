import React, { useState } from 'react';
import { uploadDataset } from '../services/api';

export default function AdminPanel() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) return;
    setBusy(true);
    setStatus('Uploading and indexing dataset...');
    try {
      const result = await uploadDataset(file);
      setStatus(`Indexed ${result.chunks || 0} chunks. Vector database refreshed.`);
      setFile(null);
    } catch (error) {
      setStatus(error.message || 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="admin-panel" onSubmit={handleUpload}>
      <div>
        <strong>Admin Dataset Upload</strong>
        <p>Upload JISCE JSON, JSX, JS, TXT, or MD data for RAG indexing.</p>
      </div>
      <label className="file-picker">
        <input
          type="file"
          accept=".json,.jsonl,.js,.jsx,.txt,.md"
          onChange={(event) => setFile(event.target.files?.[0] || null)}
        />
        {file ? file.name : 'Choose dataset'}
      </label>
      <button className="upload-btn" disabled={!file || busy} type="submit">
        {busy ? 'Indexing...' : 'Upload'}
      </button>
      {status && <span className="upload-status">{status}</span>}
    </form>
  );
}
