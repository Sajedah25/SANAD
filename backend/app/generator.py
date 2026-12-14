import json
import os
import time

from dotenv import load_dotenv
from google import genai
from google.genai import errors, types

from app.prompts import SYSTEM_PROMPT, build_user_message
from app.retriever import retrieve

load_dotenv()

MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")
MIN_SCORE = 0.75  # حد مؤقت من أرقام الاختبار

SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "answerable": {"type": "BOOLEAN"},
        "answer": {"type": "STRING"},
        "sources": {"type": "ARRAY", "items": {"type": "INTEGER"}},
    },
    "required": ["answerable", "answer", "sources"],
}

_client = None


def get_client():
    global _client
    if _client is None:
        _client = genai.Client()  # يقرأ GEMINI_API_KEY من البيئة
    return _client


def not_found():
    return {"answerable": False, "answer": "", "sources": []}


def generate_with_retry(**kwargs):
    """يعيد المحاولة لو سيرفر Google مزدحم (خطأ 5xx)."""
    for attempt in range(5):
        try:
            return get_client().models.generate_content(**kwargs)
        except errors.ServerError:
            if attempt == 4:
                raise  # بعد 5 محاولات نظهر الخطأ بدل ما نخفيه
            time.sleep(2 ** (attempt + 1))  # ننتظر 2 ثم 4 ثم 8 ثم 16 ثانية


def answer_question(question, k=5):
    chunks = retrieve(question, k=k)

    # حارس 1: السؤال بعيد جداً عن كل المستندات
    if not chunks or chunks[0]["score"] < MIN_SCORE:
        return not_found()

    response = generate_with_retry(
        model=MODEL,
        contents=build_user_message(question, chunks),
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            response_schema=SCHEMA,
            temperature=0,
        ),
    )

    try:
        data = json.loads(response.text)
    except (json.JSONDecodeError, TypeError):
        return not_found()

    if os.getenv("SANAD_DEBUG"):
        print("DEBUG:", data)

    # حارس 2: نقبل فقط أرقام مقاطع صحيحة وغير مكررة
    used = []
    for n in data.get("sources", []):
        if isinstance(n, int) and 1 <= n <= len(chunks) and n not in used:
            used.append(n)

    # إجابة بدون مصدر = غير مقبولة
    if not data.get("answerable") or not data.get("answer") or not used:
        return not_found()

    return {
        "answerable": True,
        "answer": data["answer"].strip(),
        "sources": [chunks[n - 1] for n in used],  # بياناتنا نحن
    }