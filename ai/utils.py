import json
import re
from pathlib import Path

def read_dataset(path):
    path = Path(path)
    text = path.read_text(encoding="utf-8", errors="ignore")
    if path.suffix.lower() in {".json", ".jsonl"}:
        try:
            if path.suffix.lower() == ".jsonl":
                rows = [json.loads(line) for line in text.splitlines() if line.strip()]
                return "\n".join(json.dumps(row, ensure_ascii=False) for row in rows)
            return json.dumps(json.loads(text), ensure_ascii=False, indent=2)
        except json.JSONDecodeError:
            return text
    return strip_js_noise(text)

def strip_js_noise(text):
    text = re.sub(r"import .*?;\n", "", text)
    text = re.sub(r"export\s+const\s+", "\n", text)
    text = re.sub(r"//.*", "", text)
    text = re.sub(r"[`{};,]", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text

def chunk_text(text, chunk_size=900, overlap=140):
    words = text.split()
    chunks = []
    start = 0
    while start < len(words):
        end = min(start + chunk_size, len(words))
        chunk = " ".join(words[start:end]).strip()
        if chunk:
            chunks.append(chunk)
        if end == len(words):
            break
        start = max(0, end - overlap)
    return chunks

def confidence_from_scores(scores):
    if not scores:
        return 0.0
    best = max(scores)
    return max(0.0, min(1.0, float(best)))
