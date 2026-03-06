import { useState, useEffect, useRef } from "react";
const C = {
  navyDeep: "#0F1B33", navy: "#1B2A4A", slate: "#3D4F6F", silver: "#8A95A8",
  cloud: "#E8ECF1", white: "#F7F8FA", prismBlue: "#4A7BF7", prismViolet: "#7C5CFC", prismAmber: "#F0A030",
};
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}
function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`, ...style,
    }}>{children}</div>
  );
}
const PrismIcon = ({ size = 48, light = false }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path d="M40 8L70 66H10L40 8Z" stroke={light ? "rgba(255,255,255,0.2)" : "rgba(27,42,74,0.2)"} strokeWidth="2" />
    <line x1="54" y1="32" x2="72" y2="22" stroke={C.prismBlue} strokeWidth="2.5" opacity="0.9" />
    <line x1="56" y1="40" x2="74" y2="38" stroke={C.prismViolet} strokeWidth="2.5" opacity="0.9" />
    <line x1="56" y1="48" x2="72" y2="56" stroke={C.prismAmber} strokeWidth="2.5" opacity="0.9" />
  </svg>
);
const GradientBar = ({ height = 4 }) => (
  <div style={{ width: "100%", height, background: `linear-gradient(90deg, ${C.prismBlue}, ${C.prismViolet}, ${C.prismAmber})` }} />
);
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { label: "About", href: "#about" }, { label: "Services", href: "#services" },
    { label: "Approach", href: "#approach" }, { label: "Founder", href: "#founder" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled || menuOpen ? "rgba(15,27,51,0.97)" : "transparent",
      backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
      transition: "all 0.4s ease",
      borderBottom: scrolled ? "1px solid rgba(74,123,247,0.1)" : "none",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
          <PrismIcon size={28} light />
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15, color: "white", letterSpacing: -0.3 }}>
            Prism <span className="pil-logo-full">Intelligence </span><span style={{ fontWeight: 300, color: C.silver, fontSize: 13, letterSpacing: 2 }}>Lab</span>
          </span>
        </a>
        <div className="pil-nav-desktop" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {links.map(l => (
            <a key={l.href} href={l.href} style={{ color: C.silver, textDecoration: "none", fontSize: 13, fontFamily: "'Outfit', sans-serif", fontWeight: 400, letterSpacing: 0.5, transition: "color 0.3s" }}
              onMouseOver={e => e.target.style.color = "white"} onMouseOut={e => e.target.style.color = C.silver}>{l.label}</a>
          ))}
        </div>
        <button className="pil-nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="メニュー" style={{
          display: "none", background: "none", border: "none", cursor: "pointer", padding: 8,
          flexDirection: "column", gap: 5, alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ display: "block", width: 22, height: 2, background: "white", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none" }} />
          <span style={{ display: "block", width: 22, height: 2, background: "white", borderRadius: 2, transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: "block", width: 22, height: 2, background: "white", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none" }} />
        </button>
      </div>
      {menuOpen && (
        <div style={{ padding: "8px 24px 24px", display: "flex", flexDirection: "column", gap: 16, borderTop: "1px solid rgba(74,123,247,0.1)" }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{ color: C.silver, textDecoration: "none", fontSize: 15, fontFamily: "'Outfit', sans-serif", fontWeight: 400, letterSpacing: 0.5, padding: "4px 0" }}>{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const handleMouse = (e) => { const r = e.currentTarget.getBoundingClientRect(); setMousePos({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }); };
  return (
    <section onMouseMove={handleMouse} style={{ position: "relative", minHeight: "100vh", background: C.navyDeep, display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(74,123,247,0.08) 0%, transparent 70%)", left: `${mousePos.x * 60}%`, top: `${mousePos.y * 60 - 10}%`, transition: "left 1.5s ease, top 1.5s ease", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,92,252,0.06) 0%, transparent 70%)", right: `${(1 - mousePos.x) * 40}%`, bottom: `${(1 - mousePos.y) * 40}%`, transition: "right 2s ease, bottom 2s ease", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}><GradientBar height={3} /></div>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "120px 24px 80px", position: "relative", zIndex: 1 }}>
        <FadeIn><PrismIcon size={48} light /></FadeIn>
        <FadeIn delay={0.15}>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 6vw, 64px)", color: "white", lineHeight: 1.15, letterSpacing: -1, marginTop: 24, marginBottom: 8 }}>混沌に光を当て、<br />本質を照らす。</h1>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 300, fontSize: "clamp(14px, 2.2vw, 20px)", color: C.silver, lineHeight: 1.7, maxWidth: 520, marginTop: 16, marginBottom: 36 }}>
            AI時代の経営を、多面的な知見と実験精神で切り拓く。<br />Prism Intelligence Lab — 経営をもっとよくする研究所。
          </p>
        </FadeIn>
        <FadeIn delay={0.45}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#contact" style={{ display: "inline-flex", alignItems: "center", padding: "13px 28px", background: `linear-gradient(135deg, ${C.prismBlue}, ${C.prismViolet})`, color: "white", fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: 14, borderRadius: 6, textDecoration: "none", boxShadow: "0 4px 20px rgba(74,123,247,0.25)", transition: "transform 0.3s" }}>お問い合わせ →</a>
            <a href="#services" style={{ display: "inline-flex", alignItems: "center", padding: "13px 28px", background: "transparent", color: C.silver, fontFamily: "'Outfit', sans-serif", fontWeight: 400, fontSize: 14, borderRadius: 6, textDecoration: "none", border: `1px solid ${C.slate}`, transition: "all 0.3s" }}>サービスを見る</a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="about" style={{ background: C.white, padding: "80px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: C.prismBlue }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 600, color: C.prismBlue, letterSpacing: 3, textTransform: "uppercase" }}>About</span>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(24px, 4vw, 38px)", color: C.navy, lineHeight: 1.3, marginBottom: 24, letterSpacing: -0.5 }}>
            プリズムが光を分解するように、<br />複雑な経営課題を本質に分解する。
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(14px, 1.6vw, 16px)", color: C.slate, lineHeight: 2, marginBottom: 20 }}>
            経営の現場には、数字・人・戦略・感情が絡み合った情報が溢れています。一見すると何色かわからないその光を、プリズムを通して具体的な色＝本質として分解し、意思決定を照らすこと。それがPrism Intelligence Labの原点です。
          </p>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(14px, 1.6vw, 16px)", color: C.slate, lineHeight: 2 }}>
            「Lab」には、正解のない経営課題に対して仮説と検証を繰り返し、AIをはじめとするテクノロジーを武器に、少人数でも大きなインパクトを出す研究所であり続けるという意志を込めています。
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="pil-metaphor" style={{ marginTop: 40, padding: "28px 28px", borderRadius: 12, background: `linear-gradient(135deg, ${C.navyDeep}, ${C.navy})`, display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
            <div className="pil-metaphor-left" style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 2 }}>混沌とした情報<br />複雑な経営課題<br />見えない本質</p>
            </div>
            <div>
              <svg className="pil-metaphor-arrow" width="28" height="28" viewBox="0 0 24 24" fill="none">
                <defs><linearGradient id="arrowG" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={C.prismBlue} /><stop offset="50%" stopColor={C.prismViolet} /><stop offset="100%" stopColor={C.prismAmber} /></linearGradient></defs>
                <path d="M5 12h14M13 5l7 7-7 7" stroke="url(#arrowG)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="pil-metaphor-right" style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: "white", fontWeight: 500, lineHeight: 2 }}>本質を色として可視化<br />多面的な光で照射<br />意思決定を前に進める</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
function Services() {
  const services = [
    { icon: "◎", color: C.prismBlue, title: "財務戦略", desc: "経営の数字を読み解き、意思決定の基盤を構築。予算策定・KPI設計・資金調達支援まで、CFOの視座で伴走します。", tags: ["財務モデリング", "KPI設計", "予算管理"] },
    { icon: "◈", color: C.prismViolet, title: "経営管理", desc: "経営管理体制の設計から構築・運用まで一気通貫で支援。管理部門の立ち上げ、月次決算の仕組み化、管理会計の導入など、経営基盤を整えます。", tags: ["管理体制構築", "月次決算", "管理会計"] },
    { icon: "◇", color: C.prismAmber, title: "AI活用", desc: "生成AI・自動化ツールを経営の武器に変換。「使ってみた」で終わらない、ROIに直結するAI導入を支援します。", tags: ["AI戦略", "自動化", "プロンプト設計"] },
  ];
  return (
    <section id="services" style={{ background: C.navyDeep, padding: "80px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: C.prismViolet }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 600, color: C.prismViolet, letterSpacing: 3, textTransform: "uppercase" }}>Services</span>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(24px, 4vw, 38px)", color: "white", lineHeight: 1.3, marginBottom: 48, letterSpacing: -0.5 }}>3つの軸で、経営を前に進める。</h2>
        </FadeIn>
        <div className="pil-services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {services.map((s, i) => (
            <FadeIn key={i} delay={0.15 + i * 0.1} style={{ height: "100%" }}>
              <div style={{ background: C.navy, borderRadius: 12, padding: "32px 24px", position: "relative", overflow: "hidden", border: "1px solid rgba(61,79,111,0.4)", height: "100%", display: "flex", flexDirection: "column", transition: "transform 0.3s, box-shadow 0.3s", cursor: "default" }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)"; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: s.color }} />
                <div style={{ width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: `${s.color}15`, marginBottom: 16, fontSize: 20 }}><span style={{ color: s.color }}>{s.icon}</span></div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 18, color: "white", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: C.silver, lineHeight: 1.8, marginBottom: 16, flex: 1 }}>{s.desc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {s.tags.map(t => (<span key={t} style={{ padding: "3px 10px", borderRadius: 20, fontSize: 10, fontFamily: "'Outfit', sans-serif", color: s.color, background: `${s.color}12`, border: `1px solid ${s.color}25` }}>{t}</span>))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
function Approach() {
  const steps = [
    { num: "01", title: "現状分析", desc: "データと対話で課題を構造化", color: C.prismBlue },
    { num: "02", title: "戦略設計", desc: "仮説を立てアクションを設計", color: C.prismViolet },
    { num: "03", title: "実装・検証", desc: "AI活用で高速に実行と改善", color: C.prismAmber },
    { num: "04", title: "定着・拡張", desc: "成果を定着させ次の成長へ", color: C.prismBlue },
  ];
  return (
    <section id="approach" style={{ background: C.white, padding: "80px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: C.prismAmber }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 600, color: C.prismAmber, letterSpacing: 3, textTransform: "uppercase" }}>Approach</span>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(24px, 4vw, 38px)", color: C.navy, lineHeight: 1.3, marginBottom: 48, letterSpacing: -0.5 }}>仮説と検証を、高速に回す。</h2>
        </FadeIn>
        <div className="pil-approach-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {steps.map((s, i) => (
            <FadeIn key={i} delay={0.15 + i * 0.1}>
              <div style={{ background: "white", borderRadius: 12, padding: "28px 20px", textAlign: "center", border: `1px solid ${C.cloud}`, transition: "transform 0.3s, box-shadow 0.3s", boxShadow: "0 2px 8px rgba(27,42,74,0.04)" }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(27,42,74,0.08)"; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(27,42,74,0.04)"; }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: s.color, margin: "0 auto 16px", color: "white", fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 16 }}>{s.num}</div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 16, color: C.navy, marginBottom: 6 }}>{s.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: C.silver, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
function Stats() {
  const stats = [
    { value: "CFO", label: "経験に基づく財務視点", color: C.prismBlue },
    { value: "AI×経営", label: "テクノロジードリブン", color: C.prismViolet },
    { value: "伴走型", label: "戦略から実行まで一気通貫", color: C.prismAmber },
  ];
  return (
    <section style={{ background: C.navy, padding: "60px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {stats.map((s, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 32px)", color: s.color, marginBottom: 6 }}>{s.value}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(11px, 1.4vw, 14px)", color: C.silver }}>{s.label}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
function Founder() {
  const credentials = [
    "スタートアップ〜上場企業にてCFO・経営管理責任者を歴任（累計12年超）",
    "主領域：経営管理、財務・会計、上場準備、資金調達、管理部門の立ち上げ・仕組み化",
    "現職の取締役CFOとして、全社AI導入戦略を主導。評価制度・福利厚生・業務フローにAI活用を組み込み、「AI前提の経営管理」を実践中",
    "Google Apps Script × 生成AIによる業務自動化を自ら設計・実装。戦略も書けて、コードも書けるCFO",
  ];
  return (
    <section id="founder" style={{ background: C.navyDeep, padding: "80px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: C.prismBlue }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 600, color: C.prismBlue, letterSpacing: 3, textTransform: "uppercase" }}>Founder</span>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(24px, 4vw, 38px)", color: "white", lineHeight: 1.3, marginBottom: 40, letterSpacing: -0.5 }}>
            データとテクノロジーを味方にした、<br />経営管理の実務家。
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {credentials.map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: C.prismBlue, marginTop: 3, flexShrink: 0 }}>▸</span>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(13px, 1.5vw, 15px)", color: "rgba(255,255,255,0.85)", lineHeight: 1.8, margin: 0 }}>{c}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
function ContactForm() {
  const [form, setForm] = useState({ company: "", name: "", email: "", type: "", stage: "", budget: "", detail: "", _hp: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const loadTimeRef = useRef(Date.now());
  const update = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const [sending, setSending] = useState(false);
  const FORM_ENDPOINT = "https://formspree.io/f/PLACEHOLDER"; // TODO: Formspreeでフォーム作成後にIDを差し替え
  const handleSubmit = async (e) => {
    e.preventDefault(); setError("");
    if (form._hp) { setSubmitted(true); return; }
    if (Date.now() - loadTimeRef.current < 3000) { setError("送信が早すぎます。もう少しお待ちください。"); return; }
    if (!form.name || !form.email || !form.type || !form.detail) { setError("必須項目を入力してください。"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError("メールアドレスの形式を確認してください。"); return; }
    if ((form.detail.match(/https?:\/\//g) || []).length >= 3) { setError("本文にURLが多すぎます。"); return; }
    setSending(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, company: form.company, type: form.type, stage: form.stage, budget: form.budget, message: form.detail }),
      });
      if (res.ok) { setSubmitted(true); } else { setError("送信に失敗しました。時間をおいて再度お試しください。"); }
    } catch { setError("通信エラーが発生しました。ネットワークを確認してください。"); }
    setSending(false);
  };
  const S = { width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${C.cloud}`, fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.navy, background: "white", outline: "none", transition: "border-color 0.3s" };
  const L = { fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 500, color: C.slate, marginBottom: 6, display: "block" };
  const R = { color: C.prismAmber, marginLeft: 2 };
  if (submitted) return (
    <div style={{ textAlign: "center", padding: "48px 16px" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: `${C.prismBlue}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 24 }}>✓</div>
      <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 20, color: C.navy, marginBottom: 10 }}>送信完了しました</h3>
      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, color: C.silver, lineHeight: 1.8 }}>内容を確認のうえ、2営業日以内にご連絡いたします。<br />ありがとうございました。</p>
    </div>
  );
  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ position: "absolute", left: -9999, opacity: 0, height: 0, overflow: "hidden" }} aria-hidden="true"><input type="text" name="_hp" tabIndex={-1} autoComplete="off" value={form._hp} onChange={update("_hp")} /></div>
      <div className="pil-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div><label style={L}>会社名</label><input style={S} value={form.company} onChange={update("company")} placeholder="株式会社〇〇" onFocus={e=>e.target.style.borderColor=C.prismBlue} onBlur={e=>e.target.style.borderColor=C.cloud} /></div>
        <div><label style={L}>お名前<span style={R}>*</span></label><input style={S} value={form.name} onChange={update("name")} placeholder="山田 太郎" required onFocus={e=>e.target.style.borderColor=C.prismBlue} onBlur={e=>e.target.style.borderColor=C.cloud} /></div>
      </div>
      <div><label style={L}>メールアドレス<span style={R}>*</span></label><input type="email" style={S} value={form.email} onChange={update("email")} placeholder="you@example.com" required onFocus={e=>e.target.style.borderColor=C.prismBlue} onBlur={e=>e.target.style.borderColor=C.cloud} /></div>
      <div className="pil-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div><label style={L}>ご相談内容<span style={R}>*</span></label>
          <select style={{...S, cursor:"pointer", color: form.type?C.navy:C.silver}} value={form.type} onChange={update("type")} required onFocus={e=>e.target.style.borderColor=C.prismBlue} onBlur={e=>e.target.style.borderColor=C.cloud}>
            <option value="" disabled>選択してください</option>
            <option value="finance">財務戦略（予算・KPI・資金調達）</option>
            <option value="management">経営管理（体制構築・月次決算・管理会計）</option>
            <option value="ai">AI活用（導入・自動化）</option>
            <option value="comprehensive">包括的な経営支援</option>
            <option value="other">その他</option>
          </select>
        </div>
        <div><label style={L}>会社のステージ</label>
          <select style={{...S, cursor:"pointer", color: form.stage?C.navy:C.silver}} value={form.stage} onChange={update("stage")} onFocus={e=>e.target.style.borderColor=C.prismBlue} onBlur={e=>e.target.style.borderColor=C.cloud}>
            <option value="" disabled>選択してください</option>
            <option value="pre-seed">プレシード / シード</option>
            <option value="early">アーリー（Series A-B）</option>
            <option value="growth">グロース（Series C以降）</option>
            <option value="smb">中小企業</option>
            <option value="enterprise">大企業・事業部</option>
          </select>
        </div>
      </div>
      <div><label style={L}>想定予算感（月額）</label>
        <select style={{...S, cursor:"pointer", color: form.budget?C.navy:C.silver}} value={form.budget} onChange={update("budget")} onFocus={e=>e.target.style.borderColor=C.prismBlue} onBlur={e=>e.target.style.borderColor=C.cloud}>
          <option value="" disabled>選択してください（任意）</option>
          <option value="under-30">〜30万円</option>
          <option value="30-50">30〜50万円</option>
          <option value="50-100">50〜100万円</option>
          <option value="100-plus">100万円以上</option>
          <option value="undecided">まだ決まっていない</option>
        </select>
      </div>
      <div><label style={L}>ご相談の詳細<span style={R}>*</span></label>
        <textarea style={{...S, minHeight:110, resize:"vertical", lineHeight:1.7}} value={form.detail} onChange={update("detail")} required placeholder={"現在の課題や、ご相談されたい内容をお書きください。\n例：月次決算に10日かかっており、AI活用で短縮したい"} onFocus={e=>e.target.style.borderColor=C.prismBlue} onBlur={e=>e.target.style.borderColor=C.cloud} />
      </div>
      {error && <div style={{ padding:"10px 14px", borderRadius:8, background:`${C.prismAmber}12`, border:`1px solid ${C.prismAmber}30`, fontFamily:"'Outfit', sans-serif", fontSize:13, color:C.prismAmber }}>{error}</div>}
      <button type="submit" disabled={sending} style={{ padding:"13px 28px", border:"none", borderRadius:8, cursor: sending ? "wait" : "pointer", background: sending ? C.slate : `linear-gradient(135deg, ${C.prismBlue}, ${C.prismViolet})`, color:"white", fontFamily:"'Outfit', sans-serif", fontWeight:500, fontSize:15, boxShadow: sending ? "none" : "0 4px 20px rgba(74,123,247,0.25)", transition:"all 0.3s", opacity: sending ? 0.7 : 1 }}>{sending ? "送信中..." : "送信する →"}</button>
      <p style={{ fontFamily:"'Outfit', sans-serif", fontSize:11, color:C.silver, lineHeight:1.6, textAlign:"center" }}>送信いただいた情報は、ご相談対応の目的にのみ使用いたします。</p>
    </form>
  );
}
function Contact() {
  return (
    <section id="contact" style={{ background: C.white, padding: "80px 24px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: C.prismBlue }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 600, color: C.prismBlue, letterSpacing: 3, textTransform: "uppercase" }}>Contact</span>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(24px, 4vw, 36px)", color: C.navy, lineHeight: 1.3, marginBottom: 8, letterSpacing: -0.5 }}>まずは、お気軽にご相談ください。</h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.silver, lineHeight: 1.8, marginBottom: 36 }}>経営課題の整理から、AI活用の壁打ちまで。初回のご相談は無料です。</p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div style={{ background: "white", borderRadius: 14, padding: "28px 24px", border: `1px solid ${C.cloud}`, boxShadow: "0 4px 24px rgba(27,42,74,0.06)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${C.prismBlue}, ${C.prismViolet}, ${C.prismAmber})` }} />
            <ContactForm />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer style={{ background: C.navyDeep, padding: "40px 24px 28px" }}>
      <GradientBar height={2} />
      <div style={{ maxWidth: 1100, margin: "0 auto", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <PrismIcon size={20} light />
          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: C.silver, letterSpacing: 1 }}>PRISM INTELLIGENCE LAB</span>
        </div>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, color: C.slate }}>&copy; 2025 Prism Intelligence Lab. All rights reserved.</span>
      </div>
    </footer>
  );
}
export default function App() {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { -webkit-font-smoothing: antialiased; }
        ::selection { background: ${C.prismBlue}40; color: white; }
        select option { color: ${C.navy}; }
        .pil-nav-desktop { display: flex !important; }
        .pil-nav-hamburger { display: none !important; }
        @media (max-width: 768px) {
          .pil-nav-desktop { display: none !important; }
          .pil-nav-hamburger { display: flex !important; }
          .pil-logo-full { display: none; }
          .pil-services-grid { grid-template-columns: 1fr !important; }
          .pil-approach-grid { grid-template-columns: 1fr 1fr !important; }
          .pil-form-row { grid-template-columns: 1fr !important; }
          .pil-metaphor { flex-direction: column !important; gap: 12px !important; padding: 24px 20px !important; }
          .pil-metaphor-arrow { transform: rotate(90deg); }
        }
        @media (max-width: 480px) {
          .pil-approach-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <Nav />
      <Hero />
      <About />
      <Services />
      <Approach />
      <Stats />
      <Founder />
      <Contact />
      <Footer />
    </div>
  );
}
