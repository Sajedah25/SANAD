import re
from pathlib import Path

from app.cleaning import normalize_arabic

TITLE_RE = re.compile(r"^#\s+(.+)$")                       # # دليل الموظف | ...
PAGE_RE = re.compile(r"^\[\[\s*صفحة\s*(\d+)\s*\]\]$")      # [[صفحة 12]]
SECTION_RE = re.compile(r"^##\s*(\d+(?:\.\d+)*)\s+(.+)$")  # ## 4.2 العنوان


def parse_document(path):
    """يقرأ الملف ويرجع قائمة بنود، كل بند معه المستند والصفحة والفقرات."""
    doc_name = Path(path).stem
    page = None
    section = None
    sections = []

    for raw in Path(path).read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line:
            continue
        if m := TITLE_RE.match(line):
            doc_name = m.group(1).split("|")[0].strip()
        elif m := PAGE_RE.match(line):
            page = int(m.group(1))
        elif m := SECTION_RE.match(line):
            section = {
                "doc": doc_name,
                "page": page,
                "section_id": m.group(1),
                "section_title": m.group(2).strip(),
                "paragraphs": [],
            }
            sections.append(section)
        elif section is not None:
            section["paragraphs"].append(line)
    return sections


def split_paragraphs(paragraphs, max_chars=600):
    """يجمع الفقرات في قطعة واحدة، وإذا تعدّت الحد يبدأ قطعة جديدة."""
    chunks, current = [], ""
    for p in paragraphs:
        if current and len(current) + len(p) + 1 > max_chars:
            chunks.append(current)
            current = p
        else:
            current = f"{current} {p}".strip()
    if current:
        chunks.append(current)
    return chunks


def build_chunks(data_dir="data"):
    chunks = []
    for path in sorted(Path(data_dir).glob("*.txt")):
        for sec in parse_document(path):
            for i, text in enumerate(split_paragraphs(sec["paragraphs"])):
                chunks.append({
                    "id": f"{path.stem}-{sec['section_id']}-{i}",
                    "doc": sec["doc"],
                    "page": sec["page"],
                    "section_id": sec["section_id"],
                    "section_title": sec["section_title"],
                    "text": text,  # النص الأصلي للعرض
                    "search_text": normalize_arabic(
                        f"{sec['section_title']}. {text}"
                    ),  # النسخة المنظّفة للبحث
                })
    return chunks


if __name__ == "__main__":
    chunks = build_chunks()
    print(f"عدد القطع: {len(chunks)}\n")
    for c in chunks:
        if c["section_id"] == "4.2":
            for k, v in c.items():
                print(f"{k}: {v}")
