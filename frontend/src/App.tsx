import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

type View = "landing" | "chat";
type IconName =
  | "arrow" | "check" | "chat" | "dashboard" | "document" | "download"
  | "employees" | "external" | "eye" | "file" | "help" | "menu" | "moon"
  | "paperclip" | "plus" | "questions" | "search" | "send" | "settings"
  | "shield" | "sparkle" | "sun" | "trash" | "upload" | "x";

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="m9 18 6-6-6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" /><path d="M8 10h8M8 14h5" /></>,
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
  document: <><path d="M6 2h8l4 4v16H6z" /><path d="M14 2v5h5M9 12h6M9 16h6" /></>,
  download: <><path d="M12 3v12m-4-4 4 4 4-4" /><path d="M5 21h14" /></>,
  employees: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  external: <><path d="M15 3h6v6M10 14 21 3" /><path d="M18 13v7H4V6h7" /></>,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
  file: <><path d="M14 2H6v20h12V6z" /><path d="M14 2v4h4" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.8 9a2.4 2.4 0 1 1 3.5 2.2c-.8.5-1.3 1-1.3 2.2M12 17h.01" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />,
  paperclip: <path d="m21 11.5-8.5 8.5a6 6 0 0 1-8.5-8.5l9-9a4 4 0 0 1 5.7 5.7l-9 9a2 2 0 1 1-2.8-2.8l8.4-8.4" />,
  plus: <path d="M12 5v14M5 12h14" />,
  questions: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.7 2.7 0 1 1 3.8 2.5c-.8.5-1.3 1-1.3 2M12 17h.01" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  send: <path d="m21 3-7 18-4-7-7-4 18-7Zm-11 11 4-4" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19 13.5v-3l-2-.7-.6-1.4.9-1.9-2.1-2.1-1.9.9-1.4-.6L11.2 3h-3l-.7 2-1.4.6-1.9-.9-2.1 2.1.9 1.9-.6 1.4-2 .7v3l2 .7.6 1.4-.9 1.9 2.1 2.1 1.9-.9 1.4.6.7 2h3l.7-2 1.4-.6 1.9.9 2.1-2.1-.9-1.9.6-1.4 2-.7Z" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
  sparkle: <><path d="m12 3 1.3 4.2 4.2 1.3-4.2 1.3L12 14l-1.3-4.2-4.2-1.3 4.2-1.3L12 3Z" /><path d="m19 16 .7 2.2 2.3.8-2.3.7L19 22l-.7-2.3L16 19l2.3-.8L19 16Z" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  trash: <><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
  upload: <><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M4 17v4h16v-4" /></>,
  x: <path d="m6 6 12 12M18 6 6 18" />,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`logo ${light ? "light" : ""}`}>
      <span className="logo-arch"><i /><b /></span>
      <strong>سَنَد</strong>
    </div>
  );
}

function Button({ children, variant = "primary", onClick, icon }: { children: ReactNode; variant?: "primary" | "secondary" | "ghost"; onClick?: () => void; icon?: IconName }) {
  return <button className={`btn ${variant}`} onClick={onClick}>{children}{icon && <Icon name={icon} size={17} />}</button>;
}


const EXAMPLES = ["كم رصيد إجازتي؟", "كيف أطلب إجازة مرضية؟", "ما تغطية التأمين الطبي؟", "متى ينزل الراتب؟"];

type Source = { doc: string; loc: string; page: string; section: string; excerpt: string; highlight: string };
type Answer = { text: ReactNode; sources: Source[] };

const SRC_LEAVE: Source = { doc: "دليل الموظف", loc: "صفحة ١٢ · البند ٤.٢", page: "١٢", section: "٤.٢ الاستحقاق والترحيل", excerpt: "يستحق الموظف عن كل سنة إجازة سنوية لا تقل مدتها عن واحد وعشرين يوماً، تزاد إلى ثلاثين يوماً إذا أمضى خمس سنوات متصلة في خدمة الشركة.", highlight: "يجوز للموظف، بعد موافقة مديره المباشر، ترحيل رصيد لا يتجاوز عشرة أيام إلى السنة التالية، على أن يُستخدم خلال الربع الأول من العام." };
const SRC_SICK: Source = { doc: "دليل الموظف", loc: "صفحة ١٥ · البند ٥.١", page: "١٥", section: "٥.١ الإجازة المرضية", excerpt: "تُمنح الإجازة المرضية وفق نظام العمل، ويُشترط تقديم تقرير طبي معتمد من منشأة صحية مرخصة أو عبر تطبيق صحة.", highlight: "تُصرف الأجرة كاملة عن أول ثلاثين يوماً، ثم ٧٥٪ عن الستين يوماً التالية، ثم بدون أجر عن الثلاثين يوماً الأخيرة." };
const SRC_INS: Source = { doc: "دليل التأمين الطبي", loc: "صفحة ٤ · البند ٢.١", page: "٤", section: "٢.١ نطاق التغطية", excerpt: "تشمل الوثيقة الموظف وزوجه وحتى ثلاثة من الأبناء، وفق شبكة مقدمي الخدمة المعتمدة لدى مجلس الضمان الصحي.", highlight: "حد التغطية السنوي ٢٥٠,٠٠٠ ريال للفرد، ويتحمل المؤمَّن له ١٠٪ من قيمة الكشف في العيادات الخارجية بحد أقصى ٢٠٠ ريال." };
const SRC_PAY: Source = { doc: "دليل الموظف", loc: "صفحة ٨ · البند ٣.١", page: "٨", section: "٣.١ صرف الرواتب", excerpt: "تُحوَّل الرواتب إلى الحسابات البنكية للموظفين عبر نظام حماية الأجور.", highlight: "يتم صرف الراتب في اليوم ٢٥ من كل شهر ميلادي، وإذا صادف يوم إجازة رسمية يُصرف في آخر يوم عمل قبله." };

function findAnswer(q: string): Answer | null {
  const t = q.replace(/[\u064B-\u065F]/g, "");
  if (/مرض|مريض|طبي[ةه]? ?عذر|تقرير طبي/.test(t) && !/تأمين/.test(t))
    return { text: <><p>تُمنح الإجازة المرضية بتقرير طبي معتمد، والأجر يكون على ثلاث مراحل: <strong>أول ٣٠ يوماً بأجر كامل</strong>، ثم <strong>٦٠ يوماً بنسبة ٧٥٪</strong>، ثم <strong>٣٠ يوماً بدون أجر</strong>.</p><p>لطلبها، قدّم الطلب عبر نظام الخدمة الذاتية وأرفق التقرير الطبي خلال يومين من الغياب.</p></>, sources: [SRC_SICK] };
  if (/تأمين|علاج|اسنان|أسنان|مستشفى|طبي/.test(t))
    return { text: <><p>التأمين الطبي يغطي <strong>الموظف وزوجه وحتى ٣ أبناء</strong> بحد سنوي <strong>٢٥٠,٠٠٠ ريال</strong> للفرد، داخل شبكة مقدمي الخدمة المعتمدة.</p><p>تتحمل <strong>١٠٪</strong> من قيمة الكشف في العيادات الخارجية بحد أقصى ٢٠٠ ريال.</p></>, sources: [SRC_INS] };
  if (/راتب|رواتب|معاش|ينزل|يصرف|ينزل|تحويل الراتب/.test(t) && !/بدل/.test(t))
    return { text: <p>ينزل الراتب في <strong>اليوم ٢٥ من كل شهر ميلادي</strong>. وإذا صادف إجازة رسمية، يُصرف في آخر يوم عمل قبله.</p>, sources: [SRC_PAY] };
  if (/اجاز|إجاز|رصيد|رحل|ترحيل/.test(t))
    return { text: <><p>تستحق إجازة سنوية مدتها <strong>٢١ يوماً</strong> بأجر كامل عن كل سنة خدمة، وتزيد إلى <strong>٣٠ يوماً</strong> بعد خمس سنوات متصلة.</p><p>ويمكن ترحيل حتى <strong>١٠ أيام</strong> للسنة التالية بموافقة المدير المباشر، على أن تُستخدم في الربع الأول.</p></>, sources: [SRC_LEAVE] };
  return null;
}

type Msg = { id: number; role: "user" | "sanad"; text?: string; answer?: Answer | null };

function Landing({ go, ask }: { go: (view: View) => void; ask: (q?: string) => void }) {
  return (
    <div className="landing" dir="rtl">
      <header className="marketing-nav">
        <Logo />
        <div><Button onClick={() => ask()}>جرّب سَنَد</Button></div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-kicker"><span><Icon name="sparkle" size={14} /></span>مساعد الموارد البشرية الذكي</div>
            <h1>سَنَدك في كل<br />سؤال <em>وظيفي</em></h1>
            <p>اسأل عن الإجازات، التأمين، الراتب، وسياسات الشركة، واحصل على إجابة فورية مع المصدر.</p>
            <div className="hero-actions"><Button icon="arrow" onClick={() => ask()}>ابدأ المحادثة</Button></div>
          </div>
          <div className="hero-visual">
            <div className="hero-glow" />
            <div className="chat-mock">
              <div className="mock-head"><div><span className="company-mark">أ</span><span><b>شركة الأفق للتقنية</b><small><i />نسخة تجريبية</small></span></div><Icon name="menu" size={18} /></div>
              <div className="mock-body">
                <div className="mock-date">مثال على محادثة</div>
                <div className="mock-user">كم يوم إجازة سنوية أستحق؟</div>
                <div className="mock-answer">
                  <span className="sanad-avatar"><Icon name="sparkle" size={14} /></span>
                  <div><b>سَنَد</b><p>تستحق إجازة سنوية مدتها <strong>٢١ يوماً</strong> بأجر كامل. وتزيد إلى ٣٠ يوماً بعد خمس سنوات متصلة.</p><button><Icon name="document" size={13} />دليل الموظف · صفحة ١٢ · البند ٤.٢</button></div>
                </div>
              </div>
              <div className="mock-input"><span>اكتب سؤالك هنا…</span><button><Icon name="send" size={16} /></button></div>
            </div>
            <div className="answer-badge"><span><Icon name="check" size={17} /></span><div><b>إجابة موثّقة</b><small>مع المصدر</small></div></div>
          </div>
        </section>

        <section className="section how" id="how">
          <SectionTitle eyebrow="ببساطة ووضوح" title="كيف يعمل سَنَد؟" />
          <div className="steps">
            {[
              ["١", "تسأل بلغتك", "اكتب سؤالك بالعربي أو باللهجة العامية، كأنك تسأل زميلك.", "chat"],
              ["٢", "سَنَد يبحث في المستندات", "يبحث في مستندات الشركة ويلتقط المقطع الأقرب لسؤالك.", "search"],
              ["٣", "تحصل على إجابة مع المصدر", "إجابة واضحة مع اسم المستند والصفحة والبند للتأكد منها.", "document"],
            ].map((step, i) => <div className="step-card" key={step[0]}><span className="step-number">{step[0]}</span><div className="step-icon"><Icon name={step[3] as IconName} /></div><h3>{step[1]}</h3><p>{step[2]}</p>{i < 2 && <i className="step-line" />}</div>)}
          </div>
        </section>

        <section className="section features" id="features">
          <SectionTitle eyebrow="ليش سَنَد؟" title="إجابات تقدر تثق فيها" />
          <div className="feature-grid three">
            {[
              ["إجابات بمصادر قابلة للتحقق", "كل إجابة مرتبطة بمستند وصفحة وبند، تضغط عليها وتشوف النص الأصلي.", "document"],
              ["يفهم العربي واللهجة", "اسأل بالطريقة اللي تعجبك: «كم باقي لي من إجازتي؟» أو «متى ينزل الراتب؟».", "chat"],
              ["لا يخترع", "إذا ما لقى الجواب في المستندات، يقول لك بصراحة بدل ما يخمّن.", "shield"],
            ].map((f) => <article key={f[0]}><span><Icon name={f[2] as IconName} /></span><h3>{f[0]}</h3><p>{f[1]}</p></article>)}
          </div>
        </section>

        <section className="section examples" id="try">
          <SectionTitle eyebrow="جرّب بنفسك" title="جرّب أسئلة" text="اضغط على أي سؤال وسيفتح لك سَنَد الإجابة مباشرة." />
          <div className="example-chips">
            {EXAMPLES.map((q) => <button key={q} onClick={() => ask(q)}><Icon name="sparkle" size={16} />{q}</button>)}
          </div>
        </section>
      </main>
      <footer className="simple-footer"><div><Logo light /></div><span>مشروع تجريبي · المحتوى خيالي لشركة الأفق للتقنية</span></footer>
    </div>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function ChatScreen({ go, initial }: { go: (view: View) => void; initial?: string }) {
  const [dark, setDark] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [source, setSource] = useState<Source | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [input, setInput] = useState("");
  const idRef = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

    const ask = async (q: string) => {
    const text = q.trim();
    if (!text || typing) return;
    const id = idRef.current++;
    setMsgs((m) => [...m, { id, role: "user", text }]);
    setTyping(true);
    setInput("");
    let answer: Answer | null;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      answer = data.answerable
        ? { text: <p>{data.text}</p>, sources: data.sources }
        : null;
    } catch {
      answer = { text: <p>تعذّر الوصول للمساعد حالياً، حاول بعد قليل.</p>, sources: [] };
    }
    setMsgs((m) => [...m, { id: idRef.current++, role: "sanad", answer }]);
    setTyping(false);
  };

  useEffect(() => {
    if (initial && !started.current) { started.current = true; ask(initial); }
  }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, typing]);

  const send = (event: FormEvent) => { event.preventDefault(); ask(input); };
  const reset = () => { setMsgs([]); setTyping(false); setMobileMenu(false); };

  return (
    <div className={`product-shell chat-shell ${dark ? "dark-chat" : ""}`} dir="rtl">
      <aside className={`chat-sidebar ${mobileMenu ? "mobile-open" : ""}`}>
        <div className="chat-side-head"><button onClick={() => go("landing")}><Logo light /></button><button className="side-close" onClick={() => setMobileMenu(false)}><Icon name="x" /></button></div>
        <button className="new-conversation" onClick={reset}><Icon name="plus" size={17} />محادثة جديدة</button>
        <div className="history-label">أسئلة مقترحة</div>
        <nav>{EXAMPLES.map((q) => <button key={q} onClick={() => { setMobileMenu(false); ask(q); }}><Icon name="chat" size={16} /><span>{q}</span></button>)}</nav>
        <div className="side-support"><button onClick={() => go("landing")}><Icon name="arrow" size={17} />العودة للصفحة الرئيسية</button></div>
      </aside>
      {mobileMenu && <button className="mobile-overlay" onClick={() => setMobileMenu(false)} aria-label="إغلاق القائمة" />}
      <main className="chat-main">
        <header className="product-topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(true)}><Icon name="menu" /></button>
          <div className="company-title"><span className="company-mark">أ</span><div><b>نسخة تجريبية – شركة الأفق للتقنية</b><small><i />سَنَد متصل الآن</small></div></div>
          <div className="topbar-actions"><button onClick={() => setDark(!dark)} aria-label="تبديل الوضع"><Icon name={dark ? "sun" : "moon"} size={18} /></button><button onClick={() => go("landing")} aria-label="الرئيسية"><Icon name="arrow" size={18} /></button></div>
        </header>
        <div className="chat-scroll">
          {msgs.length === 0 && !typing ? (
            <ChatWelcome onAsk={ask} />
          ) : (
            <div className="conversation-area">
              {msgs.map((m) => m.role === "user"
                ? <div className="employee-message" key={m.id}><span>أنت</span><div>{m.text}</div></div>
                : m.answer
                  ? <AnswerMsg key={m.id} answer={m.answer} openSource={setSource} />
                  : <Fallback key={m.id} />)}
              {typing && <div className="sanad-message"><span className="sanad-avatar"><Icon name="sparkle" size={15} /></span><div className="typing"><i /><i /><i /></div></div>}
              <div ref={endRef} />
            </div>
          )}
        </div>
        <div className="chat-composer-wrap">
          <form className="chat-composer" onSubmit={send}><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="اكتب سؤالك هنا…" /><button className="chat-send" disabled={!input.trim() || typing}><Icon name="send" size={19} /></button></form>
          <p><Icon name="shield" size={11} />الإجابات مبنية على مستندات الشركة فقط</p>
        </div>
      </main>
      {source && <SourcePanel s={source} close={() => setSource(null)} />}
    </div>
  );
}

function ChatWelcome({ onAsk }: { onAsk: (q: string) => void }) {
  const icons: IconName[] = ["file", "help", "shield", "questions"];
  return <div className="chat-welcome"><div className="welcome-sanad"><Icon name="sparkle" size={28} /></div><h1>أهلاً، كيف أقدر أساعدك اليوم؟</h1><p>اسألني عن الإجازات، التأمين، الرواتب، أو أي سياسة وظيفية في شركة الأفق.</p><div className="suggestions">{EXAMPLES.map((x, i) => <button key={x} onClick={() => onAsk(x)}><span><Icon name={icons[i]} size={18} /></span>{x}<Icon name="arrow" size={15} /></button>)}</div></div>;
}

function AnswerMsg({ answer, openSource }: { answer: Answer; openSource: (s: Source) => void }) {
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  return <div className="sanad-message"><span className="sanad-avatar"><Icon name="sparkle" size={15} /></span><div className="answer-wrap"><div className="answer-name"><b>سَنَد</b></div><div className="answer-bubble">{answer.text}<div className="citation-title"><Icon name="document" size={14} />المصادر</div>{answer.sources.map((s) => <button className="citation" key={s.loc} onClick={() => openSource(s)}><Icon name="file" size={15} /><span><b>{s.doc}</b><small>{s.loc}</small></span><Icon name="external" size={14} /></button>)}</div><div className="answer-tools"><span>هل كانت الإجابة مفيدة؟</span><button className={vote === "yes" ? "selected" : ""} onClick={() => setVote("yes")}>👍 مفيدة</button><button className={vote === "no" ? "selected" : ""} onClick={() => setVote("no")}>👎 غير مفيدة</button></div></div></div>;
}

function Fallback() {
  return <div className="fallback-inline"><span><Icon name="search" size={22} /></span><div><h3>لم أجد هذا في سياسات الشركة</h3><p>ما أبغى أعطيك معلومة غير مؤكدة. جرّب تعيد صياغة السؤال، أو اسأل عن الإجازات أو التأمين أو الراتب.</p></div></div>;
}

function SourcePanel({ s, close }: { s: Source; close: () => void }) {
  return <aside className="source-panel"><header><div><span><Icon name="document" size={18} /></span><div><b>{s.doc}</b><small>مستند تجريبي</small></div></div><button onClick={close}><Icon name="x" /></button></header><div className="source-toolbar"><span>صفحة {s.page}</span></div><div className="document-preview"><span className="doc-brand">شركة الأفق للتقنية</span><h4>{s.section}</h4><p>{s.excerpt}</p><p className="highlighted">{s.highlight}</p><div className="doc-page">{s.page}</div></div><div className="matched-source"><Icon name="check" size={14} />تمت مطابقة هذا المقطع مع الإجابة</div></aside>;
}

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [initial, setInitial] = useState<string | undefined>();
  const [key, setKey] = useState(0);
  const ask = (q?: string) => { setInitial(q); setKey((k) => k + 1); setView("chat"); window.scrollTo(0, 0); };
  return view === "landing" ? <Landing go={setView} ask={ask} /> : <ChatScreen key={key} go={setView} initial={initial} />;
}
