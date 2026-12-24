const STATS = [
  { value: "5+",   label: "Years in software" },
  { value: "400+", label: "Live pipelines on platform" },
  { value: "1M+",  label: "Records synced on platform" },
  { value: "10K+", label: "Downloads per mobile app" },
];

const DEMO = "https://ai-knowledge-base-gk1000.streamlit.app";

export default function Hero() {
  return (
    <section id="hero" className="pt-28 md:pt-36 pb-16">
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        <div>
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase mb-6" style={{ color: "var(--muted)" }}>
            Pune, India
          </p>
          <h1
            className="font-display font-black leading-[0.95] tracking-tight mb-6"
            style={{ fontSize: "clamp(52px, 8vw, 104px)" }}
          >
            Gaurav <span className="italic" style={{ color: "var(--accent)" }}>Katkar</span>
          </h1>
          <p className="text-lg md:text-xl mb-3">AI Solutions Developer · GenAI Engineer</p>
          <p className="max-w-xl leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
            I build AI products that companies use every day: chatbots that answer from their own data, voice agents that coach their teams, and workflows that automate routine work.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#experience"
              className="rounded-md px-5 py-3 text-sm font-semibold"
              style={{ background: "var(--accent)", color: "var(--bg)" }}
            >
              View Work
            </a>
            <a
              href={DEMO}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-5 py-3 text-sm font-semibold"
              style={{ border: "1px solid var(--accent)", color: "var(--accent)" }}
            >
              Try the Live Demo ↗
            </a>
            <a
              href="/Gaurav_Katkar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-5 py-3 text-sm font-semibold"
              style={{ border: "1px solid var(--border)" }}
            >
              Resume ↗
            </a>
          </div>
        </div>

        <dl
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-xl"
          style={{ background: "var(--border)", border: "1px solid var(--border)" }}
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse p-5 md:p-6" style={{ background: "var(--surface)" }}>
              <dt className="text-[10px] tracking-[0.15em] uppercase mt-2" style={{ color: "var(--muted)" }}>{s.label}</dt>
              <dd className="font-display font-black leading-none" style={{ fontSize: "clamp(30px, 4vw, 46px)" }}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
