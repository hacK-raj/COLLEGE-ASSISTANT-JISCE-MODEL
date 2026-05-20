import os
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[1]
VECTOR_DIR = ROOT_DIR / "ai" / "vector_store"
DATA_DIR = ROOT_DIR / "ai" / "data"

EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
SLM_MODEL = os.getenv("SLM_MODEL", "mistralai/Mistral-7B-Instruct-v0.3")
TOP_K = int(os.getenv("TOP_K", "4"))
DOMAIN_THRESHOLD = float(os.getenv("DOMAIN_THRESHOLD", "0.35"))
MAX_NEW_TOKENS = int(os.getenv("MAX_NEW_TOKENS", "350"))

DOMAIN_TERMS = {
    "jisce", "jis", "college", "engineering", "kalyani", "admission", "fees",
    "fee", "department", "faculty", "syllabus", "semester", "exam", "notice",
    "placement", "training", "internship", "campus", "library", "routine",
    "mca", "btech", "b.tech", "diploma", "makaut", "hostel", "scholarship",
    "hod", "principal", "cst", "cse", "aiml", "it", "ece", "ee", "me", "ce",
    "bca", "bba", "mba", "mtech", "course", "branch", "contact", "phone",
    "email", "address", "transport", "lab", "labs", "books", "routine"
}
