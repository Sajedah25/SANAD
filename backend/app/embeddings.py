import math
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

MODEL_NAME = os.getenv("GEMINI_EMBED_MODEL", "gemini-embedding-001")
DIM = 768
_client = None


def get_client():
    global _client
    if _client is None:
        _client = genai.Client()  # يقرأ GEMINI_API_KEY من البيئة
    return _client


def get_model():
    """للتوافق مع main.py: لا يوجد نموذج محلي، فقط عميل Gemini."""
    return get_client()


def _normalize(v):
    n = math.sqrt(sum(x * x for x in v)) or 1.0
    return [x / n for x in v]


def _embed(texts, task_type):
    out = []
    for i in range(0, len(texts), 50):
        resp = get_client().models.embed_content(
            model=MODEL_NAME,
            contents=texts[i:i + 50],
            config=types.EmbedContentConfig(
                task_type=task_type, output_dimensionality=DIM
            ),
        )
        out.extend(_normalize(e.values) for e in resp.embeddings)
    return out


def embed_passages(texts):
    """للقطع المخزّنة."""
    return _embed(list(texts), "RETRIEVAL_DOCUMENT")


def embed_query(text):
    """لسؤال المستخدم."""
    return _embed([text], "RETRIEVAL_QUERY")[0]