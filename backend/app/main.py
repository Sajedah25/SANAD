from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from google.genai import errors
from pydantic import BaseModel, Field

from app.embeddings import get_model
from app.generator import answer_question
from app.retriever import get_collection

AR_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def ar(value) -> str:
    """يحوّل الأرقام العادية إلى هندية (التصميم يعرضها كذا)."""
    return str(value).translate(AR_DIGITS)


@asynccontextmanager
async def lifespan(app):
    # نحمّل النموذج والقاعدة عند التشغيل، فأول سؤال ما ينتظر
    get_model()
    get_collection()
    yield


app = FastAPI(title="SANAD API", lifespan=lifespan)


class AskRequest(BaseModel):
    question: str = Field(min_length=1, max_length=500)


def to_source(s):
    page = ar(s["page"])
    sec = ar(s["section_id"])
    return {
        "doc": s["doc"],
        "loc": f"صفحة {page} · البند {sec}",
        "page": page,
        "section": f"{sec} {s['section_title']}",
        "excerpt": "",
        "highlight": ar(s["text"]),
    }


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/ask")
def ask(req: AskRequest):
    question = req.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="السؤال فارغ")

    try:
        result = answer_question(question)
    except errors.APIError as e:
        print(f"Gemini error: {getattr(e, 'code', '?')}")  # التفاصيل في سجل السيرفر فقط
        raise HTTPException(
            status_code=503,
            detail="تعذّر الوصول للمساعد حالياً، حاول بعد قليل.",
        )

    if not result["answerable"]:
        return {"answerable": False, "text": "", "sources": []}

    return {
        "answerable": True,
        "text": ar(result["answer"]),
        "sources": [to_source(s) for s in result["sources"]],
    }