"use client";

import { motion, type Variants } from "framer-motion";
import { ProjectCards, JOMBAY_PROJECTS } from "@/components/Projects";

const AI_BULLETS = [
  "Improved a multi-tenant RAG chatbot on the Jombay.ai platform, and built out an AI voice agent platform now used by multiple clients.",
  "Enterprise RAG chatbot: I found that changing tool definitions were breaking the prompt cache, and kept them the same across turns. That helped cut LLM cost by 30%.",
  "AI voice agent platform: I proposed and built call resume. A dropped call continues the same attempt, which enforces the single-attempt rule and saves cost from repeated restarts.",
  "Built core parts of a workflow engine (400+ live pipelines, 20+ clients) and a data ingestion platform (1M+ records).",
  "Built client solutions for recruitment screening and succession planning.",
];

const DEV_BULLETS = [
  "Built core features in two production Flutter apps with 10,000+ downloads each, on team codebases.",
  "Built assessment modules with face-detection proctoring, offline-first Realm caching and Zoom Video SDK sessions.",
  "Set up automated CI/CD pipelines for iOS and Android.",
  "Built async video interview and case study recording, with chunked uploads validated on the server.",
  "Also built four Flutter apps on my own: two freelance, two personal.",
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
    <section id="experience" className="py-20 md:py-28" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">

        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="section-label">
            <span>02</span>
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
          <div className="grid md:grid-cols-2 gap-14 md:gap-20 mb-16">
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

        <ProjectCards projects={JOMBAY_PROJECTS} heading="h4" />
      </div>
    </section>
  );
}
