"use client";

import { motion } from "framer-motion";

const GROUPS = [
  {
    category: "AI & LLM",
    items: ["Anthropic Claude API", "LLM Application Development", "Prompt Engineering", "Multi-Agent Systems", "AI Workflow Design", "n8n", "MCP", "Voice AI", "ElevenLabs", "Conversation Design", "LLM Guardrails", "Model Routing", "Response Caching"],
  },
  {
    category: "AI Architecture",
    items: ["RAG Pipelines", "Vector Databases", "Semantic Search", "Embedding Systems", "AWS RAG", "AWS Bedrock", "Amazon Titan Embeddings v2", "pgvector", "Reranking", "LLM Evaluation"],
  },
  {
    category: "Backend",
    items: ["Python", "FastAPI", "PostgreSQL", "Ruby on Rails", "REST APIs", "MongoDB", "Redis", "Sidekiq", "WebRTC", "CI/CD Pipelines", "Clean Architecture"],
  },
  {
    category: "Frontend & Mobile",
    items: ["React.js", "Next.js", "TypeScript", "Angular", "Flutter / Dart", "Firebase"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <div className="section-label">
            <span>05</span>
            <span>Core Skills</span>
          </div>
        </motion.div>

        <div>
          {GROUPS.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="grid md:grid-cols-[220px_1fr] gap-4 md:gap-16 py-7"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div
                className="text-[11px] font-medium tracking-[0.12em] uppercase pt-0.5"
                style={{ color: "var(--muted)" }}
              >
                {group.category}
              </div>
              <div className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {group.items.join("  ·  ")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
