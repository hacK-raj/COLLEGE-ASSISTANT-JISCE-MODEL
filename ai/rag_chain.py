from config import DOMAIN_TERMS, DOMAIN_THRESHOLD
from utils import confidence_from_scores

REFUSAL = (
    "I'm JISCE Assistant, designed exclusively for JIS College of Engineering. "
    "I can only help with information about JISCE. Please ask me something about our college."
)

GREETINGS = {"hi", "hello", "hey", "good morning", "good afternoon", "good evening"}

def keyword_domain_score(query):
    q = query.lower()
    hits = sum(1 for term in DOMAIN_TERMS if term in q)
    return min(1.0, hits / 2)

def is_domain_query(query, retrieved):
    semantic = retrieved[0]["score"] if retrieved else 0.0
    return max(keyword_domain_score(query), semantic) >= DOMAIN_THRESHOLD

def build_prompt(query, retrieved):
    context = "\n\n".join(
        f"[Source: {item['source']} | Score: {item['score']:.2f}]\n{item['text']}"
        for item in retrieved
    )
    return f"""You are JISCE Assistant, a domain-restricted college AI for JIS College of Engineering, Kalyani.

Rules:
1. Answer only using the context.
2. If the answer is not in context, say you do not have that detail and provide JISCE admission contact.
3. Refuse unrelated questions.
4. Keep answers concise, factual, and student friendly.

Context:
{context}

Question: {query}
Answer:"""

def generate_answer(query, retrieved, generator=None):
    if query.strip().lower() in GREETINGS:
        return {
            "answer": (
                "Hello! I am JISCE Assistant. You can ask me about JISCE admissions, "
                "fees, departments, faculty, syllabus, exams, notices, placements, "
                "library, facilities, class routine, and student support."
            ),
            "confidence": 1.0,
            "sources": [],
            "restricted": False,
        }

    if not is_domain_query(query, retrieved):
        return {"answer": REFUSAL, "confidence": 0.0, "sources": [], "restricted": True}

    if generator:
        prompt = build_prompt(query, retrieved)
        text = generator(prompt)[0]["generated_text"].strip()
    else:
        bullets = []
        for item in retrieved[:3]:
            snippet = item["text"][:650].strip()
            bullets.append(f"- {snippet}")
        text = "Here is the relevant JISCE information I found:\n\n" + "\n".join(bullets)

    scores = [item["score"] for item in retrieved]
    sources = sorted({item["source"] for item in retrieved})
    return {
        "answer": text,
        "confidence": confidence_from_scores(scores),
        "sources": sources,
        "restricted": False,
    }
