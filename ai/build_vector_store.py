import argparse
import json
import pickle
from pathlib import Path

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

from config import EMBEDDING_MODEL, VECTOR_DIR
from utils import chunk_text, read_dataset

def build(dataset_path):
    VECTOR_DIR.mkdir(parents=True, exist_ok=True)
    text = read_dataset(dataset_path)
    chunks = chunk_text(text)
    model = SentenceTransformer(EMBEDDING_MODEL)
    embeddings = model.encode(chunks, normalize_embeddings=True, show_progress_bar=True)
    embeddings = np.asarray(embeddings, dtype="float32")

    index = faiss.IndexFlatIP(embeddings.shape[1])
    index.add(embeddings)
    faiss.write_index(index, str(VECTOR_DIR / "jisce.faiss"))

    metadata = [
        {"id": i, "source": Path(dataset_path).name, "text": chunk}
        for i, chunk in enumerate(chunks)
    ]
    (VECTOR_DIR / "chunks.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding="utf-8")
    with open(VECTOR_DIR / "embedding_model.pkl", "wb") as f:
        pickle.dump({"model_name": EMBEDDING_MODEL}, f)
    return len(chunks)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", default="src/data/collegeData.js")
    args = parser.parse_args()
    count = build(args.dataset)
    print(f"Indexed {count} chunks into {VECTOR_DIR}")
