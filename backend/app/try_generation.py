import sys

from app.generator import answer_question

QUESTIONS = [
    # لها جواب
    "كم رصيد إجازتي؟",
    "متى ينزل الراتب؟",
    "أبغى أشتغل من البيت",
    "ولدت زوجتي، كيف أضيف المولود للتأمين؟",
    # ما لها جواب: المفروض "لم أجد"
    "كم بدل الإعاشة؟",
    "كم مبلغ السلفة اللي أقدر آخذها؟",
    "كم فترة الإشعار قبل الاستقالة؟",
    "هل الشركة تدفع رسوم الدراسة؟",
]


def show(q):
    print(f"\nالسؤال: {q}")
    try:
        res = answer_question(q)
    except Exception as e:
        print(f"  ⚠️ {type(e).__name__}: {str(e)[:150]}")
        return
    if not res["answerable"]:
        print("  ← لم أجد هذا في سياسات الشركة")
        return
    print("  الإجابة:", res["answer"])
    for s in res["sources"]:
        print(f"  مصدر: {s['doc']} | ص{s['page']} | {s['section_id']} {s['section_title']}")


if __name__ == "__main__":
    for q in (sys.argv[1:] or QUESTIONS):
        show(q)