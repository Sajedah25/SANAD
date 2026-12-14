from app.retriever import get_collection, retrieve

E = "دليل الموظف"
I = "دليل التأمين الطبي"

# (السؤال، المستند المتوقع، البند المتوقع)
ANSWERABLE = [
    ("كم رصيد إجازتي؟", E, "4.2"),
    ("متى ينزل الراتب؟", E, "3.1"),
    ("كيف أطلب إجازة مرضية؟", E, "5.1"),
    ("وش تغطية التأمين الطبي؟", I, "2.1"),
    ("كم باقي لي من الإجازة وأقدر أرحّلها؟", E, "4.2"),
    ("أبغى أشتغل من البيت", E, "7.1"),
    ("كم أيام إجازة الزواج؟", E, "5.2"),
    ("كم مكافأة نهاية الخدمة؟", E, "6.1"),
    ("متى يبدأ الدوام؟", E, "2.1"),
    ("كيف يحسب العمل الإضافي؟", E, "2.2"),
    ("كم نسبة بدل السكن؟", E, "3.2"),
    ("هل التأمين يغطي العمليات التجميلية؟", I, "2.2"),
    ("وش أسوي قبل العملية الجراحية؟", I, "3.2"),
    ("ولدت زوجتي، كيف أضيف المولود للتأمين؟", I, "4.1"),
    ("هل عيد الأضحى إجازة رسمية؟", E, "4.4"),
]

# أسئلة ما لها جواب في المستندات
UNANSWERABLE = [
    "كم بدل الإعاشة؟",
    "كم مبلغ السلفة اللي أقدر آخذها؟",
    "هل فيه إجازة بدون راتب؟",
    "وش عاصمة فرنسا؟",
]


def main():
    n = get_collection().count()  # نجيب كل القطع عشان نعرف مرتبة البند الصحيح
    ranks = []
    print("=== أسئلة لها جواب ===")
    for q, doc, sec in ANSWERABLE:
        res = retrieve(q, k=n)
        rank = next(i for i, r in enumerate(res, 1)
                    if r["doc"] == doc and r["section_id"] == sec)
        ranks.append(rank)
        mark = "✅" if rank == 1 else ("⚠️" if rank <= 3 else "❌")
        print(f"{mark} مرتبة {rank:>2} | الأعلى {res[0]['score']} | {q}")

    total = len(ranks)
    for k in (1, 3, 5):
        hits = sum(1 for r in ranks if r <= k)
        print(f"  أول {k}: {hits}/{total}")

    print("\n=== أسئلة ما لها جواب (أعلى درجة وأقرب بند) ===")
    for q in UNANSWERABLE:
        top = retrieve(q, k=1)[0]
        print(f"  {top['score']} | {top['section_id']} {top['section_title']} | {q}")


if __name__ == "__main__":
    main()
