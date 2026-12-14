import chromadb

from app.chunking import build_chunks
from app.embeddings import embed_passages

DB_PATH = "chroma_db"
COLLECTION = "sanad"


def main():
    chunks = build_chunks("data")
    print(f"عدد القطع: {len(chunks)}")

    client = chromadb.PersistentClient(path=DB_PATH)
    try:
        client.delete_collection(COLLECTION)  # نبدأ نظيف في كل تشغيل
    except Exception:
        pass
    col = client.create_collection(
        name=COLLECTION,
        configuration={"hnsw": {"space": "cosine"}},
    )

    print("جارٍ تحويل القطع إلى متجهات...")
    vectors = embed_passages([c["search_text"] for c in chunks])

    col.add(
        ids=[c["id"] for c in chunks],
        embeddings=vectors,
        documents=[c["text"] for c in chunks],  # النص الأصلي للعرض
        metadatas=[
            {
                "doc": c["doc"],
                "page": c["page"],
                "section_id": c["section_id"],
                "section_title": c["section_title"],
            }
            for c in chunks
        ],
    )
    print(f"تم تخزين {col.count()} قطعة. أبعاد المتجه: {len(vectors[0])}")


if __name__ == "__main__":
    main()
