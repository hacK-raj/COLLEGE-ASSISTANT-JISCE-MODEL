from pathlib import Path

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel

from build_vector_store import build
from config import ROOT_DIR
from rag_chain import generate_answer
from retriever import FaissRetriever

load_dotenv(ROOT_DIR / ".env")

app = FastAPI(title="JISCE SLM RAG Service")
retriever = FaissRetriever()
generator = None

class ChatRequest(BaseModel):
    query: str
    sessionId: str | None = None
    history: list[dict] = []

class IndexRequest(BaseModel):
    path: str

@app.on_event("startup")
def startup():
    global retriever
    default_dataset = ROOT_DIR / "src" / "data" / "collegeData.js"
    if not retriever.chunks and default_dataset.exists():
        build(default_dataset)
        retriever = FaissRetriever()

@app.get("/health")
def health():
    return {"ok": True, "service": "jisce-rag-service", "chunks": len(retriever.chunks)}

@app.post("/index")
def index(req: IndexRequest):
    global retriever
    count = build(Path(req.path))
    retriever = FaissRetriever()
    return {"chunks": count}

@app.post("/chat")
def chat(req: ChatRequest):
    retrieved = retriever.search(req.query)
    return generate_answer(req.query, retrieved, generator)

if __name__ == "__main__":
    uvicorn.run("rag_service:app", host="127.0.0.1", port=8000, reload=True)
