import json
from pathlib import Path

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

from config import EMBEDDING_MODEL, TOP_K, VECTOR_DIR

class FaissRetriever:
    def __init__(self):
        self.model = SentenceTransformer(EMBEDDING_MODEL)
        self.index_path = VECTOR_DIR / "jisce.faiss"
        self.chunks_path = VECTOR_DIR / "chunks.json"
        self.index = None
        self.chunks = []
        self.load()

    def load(self):
        if self.index_path.exists() and self.chunks_path.exists():
            self.index = faiss.read_index(str(self.index_path))
            self.chunks = json.loads(self.chunks_path.read_text(encoding="utf-8"))

    def search(self, query, top_k=TOP_K):
        if self.index is None or not self.chunks:
            return []
        vector = self.model.encode([query], normalize_embeddings=True)
        scores, ids = self.index.search(np.asarray(vector, dtype="float32"), top_k)
        results = []
        for score, idx in zip(scores[0], ids[0]):
            if idx >= 0:
                item = self.chunks[int(idx)]
                results.append({**item, "score": float(score)})
        return results
