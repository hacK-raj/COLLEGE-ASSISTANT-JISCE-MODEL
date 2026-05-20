# A Comparative Analysis of Open-Source Large Language Models and Techniques for Conversion into Customised Small Language Models

## 1. Abstract
This project compares open-source LLMs and implements a domain-restricted Small Language Model system for JIS College of Engineering. The final application is a College Assistant AI chatbot that answers only JISCE-related questions using Retrieval Augmented Generation, semantic search, prompt restriction, MongoDB chat history, and an admin dataset upload workflow.

## 2. Introduction
Large Language Models can answer broad questions, but college helpdesk systems require factual, restricted, and low-cost responses. This project studies Llama, Mistral, and Gemma, then converts the selected model into a practical JISCE-focused assistant using quantization, QLoRA fine-tuning, and FAISS-based RAG.

## 3. Problem Statement
Generic LLMs may hallucinate, expose irrelevant answers, and require high inference resources. JISCE needs a controlled assistant that answers admissions, fees, syllabus, semester subjects, faculty, exams, placements, notices, library, campus facilities, and student support queries only from trusted college data.

## 4. Objectives
- Compare Llama, Mistral, and Gemma for SLM conversion.
- Build a domain-restricted JISCE assistant.
- Use JSON/JSX college dataset for retrieval and training.
- Implement semantic search with FAISS.
- Add chat history, admin upload, source display, confidence score, and typing animation.
- Provide runnable frontend, backend, and AI service.

## 5. Literature Survey
Recent open-source LLM research shows that smaller instruction-tuned models can perform well when combined with retrieval. LoRA and QLoRA reduce fine-tuning cost by training adapter weights instead of the full model. RAG improves factual reliability by retrieving domain documents before generation. Quantization reduces memory usage, enabling local or low-cost deployment.

## 6. Existing System
Most college websites use static pages, PDFs, notice boards, and manual helpdesks. Existing generic chatbots either depend on cloud APIs or answer out-of-domain questions. They often lack semantic document retrieval, admin updates, source tracking, and confidence scoring.

## 7. Proposed System
The proposed system uses React for the chatbot UI, Express for APIs, MongoDB for history and uploads, and Python for RAG. The AI service embeds college data, stores vectors in FAISS, retrieves the most relevant chunks, applies domain restriction, and returns a concise JISCE-only answer.

## 8. Methodology
1. Collect JISCE dataset in JSON/JSX/JS format.
2. Preprocess and chunk documents.
3. Generate embeddings using SentenceTransformers.
4. Store embeddings in FAISS.
5. Retrieve top-k context chunks for each query.
6. Apply keyword and semantic domain guard.
7. Generate answer using selected SLM or extractive fallback.
8. Save chat history and response metadata in MongoDB.
9. Fine-tune selected model with QLoRA when GPU is available.

## 9. System Architecture
```mermaid
flowchart LR
  U["Student/Admin"] --> F["React + Tailwind UI"]
  F --> B["Node.js Express API"]
  B --> M["MongoDB"]
  B --> A["Python FastAPI RAG Service"]
  A --> E["SentenceTransformer Embeddings"]
  E --> V["FAISS Vector Store"]
  A --> S["Quantized SLM + LoRA Adapter"]
  V --> A
  S --> A
  A --> B
  B --> F
```

## 10. Tech Stack
Frontend: React.js, Tailwind CSS, React Markdown.  
Backend: Node.js, Express.js, Multer, Axios.  
AI: Python, FastAPI, HuggingFace Transformers, LangChain-compatible design, SentenceTransformers, FAISS, PEFT/QLoRA.  
Database: MongoDB with Mongoose.  
Model: Mistral 7B Instruct selected for balanced quality and deployability.

## 11. Implementation
The implementation is split into three services. The React app sends user queries to `/api/chat`. Express stores chat messages and forwards the query to the Python RAG service. The Python service retrieves relevant college context from FAISS and generates or composes a restricted answer. Admins can upload new datasets through the UI, which triggers vector re-indexing.

## 12. Algorithms Used
- Text chunking with overlap for document preparation.
- Sentence embedding using `all-MiniLM-L6-v2`.
- FAISS inner-product similarity search with normalized vectors.
- RAG pipeline: query embedding, top-k retrieval, prompt construction, answer generation.
- Domain restriction using keyword match plus semantic similarity threshold.
- QLoRA fine-tuning using 4-bit NF4 quantization and LoRA adapters.

## 13. Model Comparison Table
| Model | Typical Size | Speed | Memory | Inference Cost | Fine-Tuning | SLM Suitability |
|---|---:|---|---|---|---|---|
| Llama 3.1/3.2 | 1B, 3B, 8B+ | Fast for 3B/8B | 2-16GB quantized | Low-medium | Strong LoRA support | Excellent, especially 3B/8B |
| Mistral 7B | 7B | Fast for quality | 4-8GB 4-bit | Low-medium | Excellent QLoRA support | Selected: best balance |
| Gemma 2 | 2B, 9B, 27B | 2B very fast, 9B strong | 2-10GB quantized | Low | Good PEFT support | Very good for constrained systems |

Selected model: Mistral 7B Instruct because it provides strong instruction following, good multilingual/general reasoning quality, efficient 4-bit deployment, and mature LoRA/QLoRA support. For very low-end machines, Gemma 2B or Llama 3.2 3B can be used with the same RAG pipeline.

## 14. Code
Important files:
- `src/App.jsx`: React chatbot orchestration.
- `src/components/AdminPanel.jsx`: dataset upload UI.
- `src/services/api.js`: frontend API client.
- `server/src/index.js`: Express server.
- `server/src/routes/chat.routes.js`: chat API.
- `server/src/routes/admin.routes.js`: admin upload and indexing API.
- `ai/rag_service.py`: Python RAG FastAPI service.
- `ai/build_vector_store.py`: embedding and FAISS index builder.
- `ai/rag_chain.py`: domain restriction and answer generation.
- `ai/finetune_qlora.py`: QLoRA training script.

## 15. API Structure
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| POST | `/api/chat` | Ask chatbot |
| GET | `/api/history/:sessionId` | Fetch chat history |
| POST | `/api/admin/upload` | Upload and index dataset |
| GET | `AI /health` | RAG service health |
| POST | `AI /chat` | Retrieve and answer |
| POST | `AI /index` | Build vector index |

## 16. Folder Structure
```text
JISCE AI ASSISTANT/
  src/
    components/
    data/
    services/
    App.jsx
    App.css
  server/
    src/
      models/
      routes/
      services/
      index.js
    uploads/
  ai/
    data/
    vector_store/
    build_vector_store.py
    rag_service.py
    finetune_qlora.py
    requirements.txt
  public/
  PROJECT_REPORT.md
  package.json
  .env.example
```

## 17. Testing
Test cases:
- Ask "What is the MCA fee?" and verify fee answer from dataset.
- Ask "Who is HOD of AIML?" and verify retrieved answer.
- Ask unrelated questions like "Who won the IPL?" and verify refusal.
- Upload updated JSON/JSX data and confirm vector chunks are rebuilt.
- Restart app and verify chat history persists from MongoDB.

## 18. Advantages
- Reduces hallucination through RAG.
- Restricts chatbot to college domain.
- Admin can update dataset without changing frontend code.
- Lower cost than cloud-only LLM usage.
- Supports future fine-tuned SLM deployment.

## 19. Limitations
- Local Mistral 7B generation needs GPU for smooth performance.
- Current fallback answer is extractive if model loading is disabled.
- Dataset quality controls final answer quality.
- Real-time notices require periodically updated source data.

## 20. Future Scope
- Add OCR/PDF ingestion for notices and syllabus.
- Add role-based admin authentication.
- Deploy model with vLLM or Ollama.
- Add multilingual Bengali/Hindi support.
- Add evaluation dashboard for accuracy, latency, and confidence.

## 21. Conclusion
The project demonstrates a complete practical workflow for comparing open-source LLMs and converting one into a customised JISCE Small Language Model system. By combining quantization, QLoRA, RAG, prompt engineering, MongoDB history, and a React interface, the assistant becomes suitable for MCA/BTech final-year submission and real college helpdesk usage.

## Complete Setup Steps
```bash
npm install
python -m venv .venv
.venv\Scripts\activate
pip install -r ai/requirements.txt
copy .env.example .env
```

Start MongoDB locally, then build the vector index:
```bash
npm run index:data
```

Run Python AI service:
```bash
npm run ai
```

Run backend:
```bash
npm run server
```

Run frontend:
```bash
npm run dev
```

Train/fine-tune model with QLoRA:
```bash
npm run train
```

Test chatbot:
```bash
curl -X POST http://localhost:5000/api/chat -H "Content-Type: application/json" -d "{\"query\":\"What is MCA fee?\",\"sessionId\":\"test\"}"
```
