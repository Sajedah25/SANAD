import chromadb

from app.cleaning import normalize_arabic
from app.embeddings import embed_query

DB_PATH = "chroma_db"
COLLECTION = "sanad"
_collection = None


def get_collection():
    """يفتح القاعدة مرة وحدة ويعيد استخدامها."""
    global _collection
    if _collection is None:
        client = chromadb.PersistentClient(path=DB_PATH)
        _collection = client.get_collection(COLLECTION)
    return _collection


def retrieve(question: str, k: int = 5):
    """يرجع أقرب k قطع للسؤال، مرتبة من الأقرب للأبعد."""
    q = normalize_arabic(question)  # نفس تنظيف المستندات
    res = get_collection().query(
        query_embeddings=[embed_query(q)],
        n_results=k,
        include=["documents", "metadatas", "distances"],
    )
    results = []
    for text, meta, dist in zip(
        res["documents"][0], res["metadatas"][0], res["distances"][0]
    ):
        results.append({
            "text": text,
            **meta,                      # doc, page, section_id, section_title
            "score": round(1 - dist, 3), # التشابه: كل ما قرب من 1 فهو أقرب
        })
    return results
