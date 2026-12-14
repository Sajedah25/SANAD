import sys

from app.retriever import retrieve

QUESTIONS = [
    # أسئلة لها إجابة
    "كم رصيد إجازتي؟",
    "متى ينزل الراتب؟",
    "كيف أطلب إجازة مرضية؟",
    "وش تغطية التأمين الطبي؟",
    # بالعامية وبصياغة مختلفة عن المستند
    "كم باقي لي من الإجازة وأقدر أرحّلها؟",
    "أبغى أشتغل من البيت",
    # أسئلة ما لها إجابة في المستندات
    "كم بدل الإعاشة؟",
    "وش عاصمة فرنسا؟",
]


def show(q):
    print(f"\nالسؤال: {q}")
    for i, r in enumerate(retrieve(q, k=3), 1):
        print(f"  {i}. [{r['score']}] {r['doc']} | ص{r['page']} | {r['section_id']} {r['section_title']}")


if __name__ == "__main__":
    # لو كتبتي سؤال بعد الأمر يجرّبه، وإلا يجرّب القائمة كلها
    for q in (sys.argv[1:] or QUESTIONS):
        show(q)
