"use client";

import { motion } from "framer-motion";

type Project = {
  number: string;
  title: string;
  subtitle: string | null;
  live: boolean;
  demo: string | null;
  description: string;
  highlights: string[];
  tags: string[];
  flow?: { phase: string; steps: string }[];
};

const PROJECTS: Project[] = [
  {
    number: "01",
    title: "AI Knowledge Base",
    subtitle: "Live Demo",
    live: true,
    demo: "https://ai-knowledge-base-gk1000.streamlit.app",
    description:
      "A fully working RAG chatbot you can try right now. Ask it anything about AI, LLMs, RAG, or transformers — it retrieves the most relevant chunks from 7 Wikipedia articles using cosine similarity, then synthesises a cited answer via GPT-OSS 120B on Groq.",
    highlights: [
      "GPT-OSS 120B on Groq for fast inference",
      "Sentence Transformers (all-MiniLM-L6-v2) for local embeddings",
      "Numpy vector store — no external DB required",
      "Multi-turn chat with per-response source citations",
    ],
    tags: ["RAG", "Groq", "GPT-OSS 120B", "Sentence Transformers", "Streamlit", "Python"],
  },
  {
    number: "02",
    title: "AI Voice Agent Platform",
    subtitle: null,
    live: false,
    demo: null,
    description:
      "A platform where staff practise real conversations with an AI voice agent, then get feedback and coaching. Each client has its own isolated scenarios, scoring and screens.",
    highlights: [
      "Real-time calls with ElevenLabs over WebRTC, with silence handling, turn limits and resume after a dropped call",
      "Post-call feedback and a voice coach",
      "Agent prompts and settings managed as code across dev, staging and production",
      "Swappable voice provider layer, per-attempt cost tracking and safety rules",
    ],
    tags: ["ElevenLabs", "Claude", "WebRTC", "Next.js", "TypeScript", "MCP"],
  },
  {
    number: "03",
    title: "Enterprise AI Chatbot",
    subtitle: null,
    live: false,
    demo: null,
    description:
      "A multi-tenant chatbot that answers questions over company data and documents, with access rules applied to each user. I contributed to its architecture and development, and know its 15-stage request pipeline end to end.",
    highlights: [
      "Permission-aware retrieval (RAG) with conversation memory",
      "Model routing, prompt composition, response caching and tool-using agents",
      "Input guardrails, output safety checks and answer verification",
      "Prompt-caching fixes that cut LLM cost by 30%",
      "Prompts 35% shorter by character count, making them 10% cheaper",
      "Request tracing and token and cost visibility",
    ],
    tags: ["Claude", "RAG", "MCP", "Ruby on Rails", "MongoDB", "Redis"],
    flow: [
      { phase: "Admit", steps: "Arrival and identity → Session and quotas → Input guardrails" },
      { phase: "Prepare", steps: "Agent profile → Context retrieval → Memory and definitions" },
      { phase: "Plan", steps: "Model routing → Prompt composition → Cache check" },
      { phase: "Answer", steps: "Plain answer or agent → LLM call" },
      { phase: "Check", steps: "Output safety → Verification and repair" },
      { phase: "Finish", steps: "Save and respond → Follow-up tasks" },
    ],
  },
  {
    number: "04",
    title: "Workflow Automation Engine",
    subtitle: null,
    live: false,
    demo: null,
    description:
      "A visual builder for multi-step business processes that combine AI agents, data operations, approvals and integrations. I built core parts of the execution engine and editor.",
    highlights: [
      "More than 20 node types, including AI agent, HTTP, script and form steps",
      "Parallel execution, sub-workflows, and pause and resume",
      "Per-item retries and step-level execution history",
      "Import and export with secrets redacted",
    ],
    tags: ["Ruby on Rails", "Sidekiq", "MongoDB", "Redis", "Next.js"],
  },
  {
    number: "05",
    title: "Data Ingestion and Integration Platform",
    subtitle: null,
    live: false,
    demo: null,
    description:
      "Pipelines that bring data from enterprise systems and files into a common model. I built core parts of the connectors, mapping and batch processing.",
    highlights: [
      "SAP SuccessFactors connector with delta sync",
      "Configurable field mapping to multiple targets",
      "Batch status tracking with retry, cancel and resume",
    ],
    tags: ["Ruby on Rails", "SAP SuccessFactors", "MongoDB", "Sidekiq"],
  },
  {
    number: "06",
    title: "Intelligent Knowledge Retrieval Engine",
    subtitle: null,
    live: false,
    demo: null,
    description:
      "A semantic search system over 200+ enterprise knowledge documents using RAG on AWS. Built end-to-end with Amazon Titan Embedding v2 for ingestion and Anthropic Claude API for response synthesis. Features a multi-dimensional confidence scoring engine — with 6-tier fallback logic to always return results.",
    highlights: [
      "Amazon Titan Embedding v2 for document ingestion on AWS",
      "Anthropic Claude API for response synthesis",
      "Multi-dimensional confidence scoring across 4 dimensions",
      "6-tier fallback logic ensuring results are always returned",
      "90%+ answer relevance in internal testing",
    ],
    tags: ["Anthropic Claude", "RAG", "AWS", "Vector DB", "Ruby on Rails", "Angular", "Amazon Titan v2"],
  },
  {
    number: "07",
    title: "AI-Powered Pricing Intelligence System",
    subtitle: null,
    live: false,
    demo: null,
    description:
      "A data-driven pricing recommendation engine trained on 3 years of historical engagement data. Uses AI to identify patterns across past engagements — industry, program type, audience size, delivery model — and surfaces the most comparable reference points for new proposals.",
    highlights: [
      "3 years of historical engagement data as training signal",
      "Pattern matching across industry, program type, audience size",
      "Comparable reference surfacing for new proposals",
      "About 60% less proposal preparation time",
      "Edge case flagging when historical coverage is insufficient",
    ],
    tags: ["AI", "Python", "Ruby on Rails", "Data Analysis", "LLM"],
  },
  {
    number: "08",
    title: "Recruitment Intelligence Pipeline",
    subtitle: null,
    live: false,
    demo: null,
    description:
      "End-to-end AI recruitment system: JD upload → competency framework and rubric generation → resume ingestion → personalised interview question generation → async video interview (mobile app) → transcript scoring → candidate fit recommendation.",
    highlights: [
      "JD parsing → competency framework and rubric generation",
      "Resume ingestion with personalised interview question generation",
      "Async video interview via Flutter mobile app",
      "Transcript scoring and candidate fit recommendation",
    ],
    tags: ["Anthropic Claude", "RAG", "Python", "Flutter", "LLM", "Prompt Engineering", "Ruby on Rails"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <div className="section-label">
            <span>04</span>
            <span>Projects</span>
          </div>
        </motion.div>

        <div>
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group grid md:grid-cols-[100px_1fr] gap-6 md:gap-14 py-12 transition-all duration-500"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              {/* Large dim project number */}
              <div className="pt-0.5">
                <span
                  className="font-display font-black leading-none select-none transition-colors duration-500"
                  style={{
                    fontSize: "clamp(48px, 6vw, 80px)",
                    color: "#e8e6df",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#dcdad1")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#e8e6df")}
                >
                  {project.number}
                </span>
              </div>

              {/* Content */}
              <div>
                {/* Title row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3 mb-1.5">
                      <h3
                        className="font-display font-bold transition-colors duration-300"
                        style={{ fontSize: "clamp(18px, 2vw, 24px)", color: "var(--fg)" }}
                      >
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <span
                          className="text-[10px] tracking-[0.15em] uppercase"
                          style={{ color: "var(--accent)" }}
                        >
                          — {project.subtitle}
                        </span>
                      )}
                    </div>
                    {project.live && (
                      <span
                        className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase px-2.5 py-1 rounded-sm"
                        style={{ background: "var(--accent)", color: "#fff" }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] tracking-[0.1em] uppercase flex items-center gap-1.5 transition-colors duration-300 shrink-0"
                      style={{ color: "var(--muted)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                    >
                      Try it Live <span className="text-sm">↗</span>
                    </a>
                  )}
                </div>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed mb-6 max-w-2xl"
                  style={{ color: "var(--muted)" }}
                >
                  {project.description}
                </p>

                {/* Highlights */}
                <ul
                  className="mb-6 max-w-2xl list-disc pl-4 space-y-1.5 text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                {/* Request flow */}
                {project.flow && (
                  <dl className="mb-6 max-w-2xl text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {project.flow.map((f) => (
                      <div
                        key={f.phase}
                        className="grid grid-cols-[80px_1fr] gap-3 py-2"
                        style={{ borderTop: "1px solid var(--border)" }}
                      >
                        <dt className="uppercase tracking-[0.12em] text-[10px] pt-0.5" style={{ color: "var(--fg)" }}>{f.phase}</dt>
                        <dd>{f.steps}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] tracking-[0.06em] px-2.5 py-1 rounded-sm transition-colors duration-300"
                      style={{ border: "1px solid rgba(0,0,0,0.1)", color: "var(--muted)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
