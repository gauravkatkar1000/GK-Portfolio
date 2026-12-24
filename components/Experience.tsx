"use client";

import { motion, type Variants } from "framer-motion";

const AI_BULLETS = [
  "Built out a multi-client AI voice agent platform for practice calls and coaching.",
  "Contributed to the architecture of a multi-tenant RAG chatbot with a 15-stage request pipeline.",
  "Cut LLM cost by 30% by fixing prompt-caching issues, and made prompts 10% cheaper by reducing their characters by 35%.",
  "Added MCP tools for auditing and updating chatbot configuration, and built per-credential access control for MCP and API access.",
  "Built core parts of a workflow automation engine and a data ingestion platform with an SAP SuccessFactors connector.",
  "Architected a RAG search system on AWS (Amazon Titan and Claude) over 200+ documents, reaching 90%+ answer relevance in internal testing.",
  "Built an AI pricing recommendation system, cutting proposal preparation time by about 60%, and a recruitment intelligence pipeline from JD parsing to candidate scoring.",
];

const DEV_BULLETS = [
  "Built and deployed two cross-platform applications from scratch on Android, iOS, and Web using Flutter with Clean Architecture and CI/CD best practices.",
  "Architected scalable enterprise applications applying SOLID principles, Repository Pattern, and Dependency Injection — spanning 50+ screens across multiple domains.",
  "Developed secure assessment modules (8+) including aptitude tests, psychometric assessments, and live proctoring with face detection and tab-switch alerts.",
  "Engineered real-time data synchronisation using stream-based REST architecture and offline-first Realm caching with custom sync retry mechanisms.",
  "Integrated Zoom Video SDK with session scheduling, attendance tracking, and recorded playback; implemented Firebase Auth with JWT and role-based access.",
  "Established automated CI/CD pipelines for iOS and Android with integrated build and test stages.",
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-6">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 text-[15px] leading-[1.75]" style={{ color: "var(--muted)" }}>
          <span
            className="mt-2 w-1 h-1 rounded-full shrink-0"
            style={{ background: "var(--accent)", opacity: 0.6 }}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Experience() {
  return (
    <section id="experience" className="py-32" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">

        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="section-label">
            <span>03</span>
            <span>Experience</span>
          </div>
        </motion.div>

        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
          {/* Role header */}
          <div className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-16 mb-14">
            <div className="space-y-1">
              <div className="text-[10px] tracking-[0.15em] uppercase" style={{ color: "var(--muted)" }}>
                Jul 2021 — Present
              </div>
              <div className="text-[10px] tracking-[0.15em] uppercase" style={{ color: "var(--muted)" }}>
                5+ years
              </div>
            </div>
            <div>
              <h3
                className="font-display font-bold mb-1.5"
                style={{ fontSize: "clamp(22px, 2.5vw, 30px)", color: "var(--fg)" }}
              >
                Senior Full Stack & AI Developer
              </h3>
              <p className="text-sm" style={{ color: "var(--muted)" }}>Jombay · Pune, India</p>
            </div>
          </div>

          {/* Bullets */}
          <div className="grid md:grid-cols-2 gap-14 md:gap-20">
            <div>
              <div
                className="text-[10px] tracking-[0.15em] uppercase mb-6 pb-4"
                style={{ color: "var(--muted)", borderBottom: "1px solid var(--border)" }}
              >
                AI & LLM Work
              </div>
              <BulletList items={AI_BULLETS} />
            </div>
            <div>
              <div
                className="text-[10px] tracking-[0.15em] uppercase mb-6 pb-4"
                style={{ color: "var(--muted)", borderBottom: "1px solid var(--border)" }}
              >
                Application Development
              </div>
              <BulletList items={DEV_BULLETS} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
