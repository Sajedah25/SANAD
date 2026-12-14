from sentence_transformers import SentenceTransformer

MODEL_NAME = "intfloat/multilingual-e5-base"
_model = None


def get_model():
    """يحمّل النموذج مرة وحدة فقط (التحميل بطيء)."""
    global _model
    if _model is None:
        _model = SentenceTransformer(MODEL_NAME)
    return _model


def embed_passages(texts):
    """للقطع المخزّنة: تحتاج بادئة passage:"""
    return get_model().encode(
        [f"passage: {t}" for t in texts],
        normalize_embeddings=True,
        show_progress_bar=False,
    ).tolist()


def embed_query(text):
    """لسؤال المستخدم: تحتاج بادئة query:"""
    return get_model().encode(
        f"query: {text}",
        normalize_embeddings=True,
    ).tolist()
