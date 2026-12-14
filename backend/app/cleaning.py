import re

# الأرقام الهندية (٠١٢...) والفارسية (۰۱۲...) ← أرقام عادية (012...)
_INDIC = "٠١٢٣٤٥٦٧٨٩" + "۰۱۲۳۴۵۶۷۸۹"
_DIGIT_MAP = str.maketrans(_INDIC, "0123456789" * 2)


def normalize_arabic(text: str) -> str:
    """ينظّف النص العربي للبحث فقط (لا نعرضه للمستخدم)."""
    text = re.sub(r"[\u064B-\u065F\u0670]", "", text)  # حذف التشكيل
    text = text.replace("\u0640", "")                  # حذف التطويل
    text = re.sub(r"[إأآٱ]", "ا", text)                # توحيد الألف
    text = text.replace("ى", "ي")                      # الألف المقصورة ← ياء
    text = text.translate(_DIGIT_MAP)                  # توحيد الأرقام
    text = re.sub(r"\s+", " ", text)                   # توحيد المسافات
    return text.strip()
