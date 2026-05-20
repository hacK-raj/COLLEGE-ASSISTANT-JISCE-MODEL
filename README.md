# JISCE Assistant SLM

Final-year MCA/BTech project: a domain-restricted College Assistant AI for JIS College of Engineering using React, Express, MongoDB, Python, FAISS RAG, and QLoRA-ready open-source SLM scripts.

Read the full report in `PROJECT_REPORT.md`.

## Run
```bash
npm install
python -m venv .venv
.venv\Scripts\activate
pip install -r ai/requirements.txt
copy .env.example .env
npm run index:data
npm run ai
npm run server
npm run dev
```

Open `http://localhost:5173`.
