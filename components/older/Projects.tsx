"use client";

import { motion } from "framer-motion";

type Project = {
  number: string;
  title: string;
  subtitle: string | null;
  live: boolean;
  demo: string | null;
  proof?: { text: string; href: string }; // shown on the card
  description: string;
  details?: { label: string; text: string }[];
  highlights: string[];
  tags: string[];
  flow?: { phase: string; steps: string }[];
};

const GROUPS: { heading: string; projects: Project[] }[] = [
  {
    heading: "Work at Jombay",
    projects: [
      {
        number: "01",
        title: "Jombay.ai Platform",
        subtitle: null,
        live: false,
        demo: null,
        description:
          "The company's multi-tenant AI platform: a chatbot over company data, a workflow engine, data ingestion and dashboards, with each client's data and access rules kept separate.",
        details: [
          { label: "Problem", text: "Client companies need to question their own data, automate processes and bring in data from other systems, without one user or client seeing another's data." },
          { label: "My role", text: "Took over the initial architecture, have been improving it, and built core parts of the workflow engine and data ingestion." },
          { label: "Decisions", text: "Compute restricted totals on the server instead of asking the model to. Hand record lookups to a cheaper sub-agent behind a feature flag. Keep the tool definitions stable so prompt caching works." },
          { label: "Result", text: "400+ live pipelines across 20+ clients and 1M+ records synced. LLM cost cut by 30% in a 20-message before-and-after test." },
        ],
        highlights: [
          "Chatbot: permission-aware retrieval, memory, guardrails, answer verification and a 15-stage request pipeline",
          "Workflows: 20+ node types, parallel runs, approvals, retries and step-level history",
          "Ingestion: SAP SuccessFactors connector with delta sync, field mapping and batch tracking",
          "Succession planning on the platform: 300+ candidates across 50+ roles, scored with code-applied weights and evidence-backed AI assessment",
          "Recruitment screening on the platform: 1,000+ candidates onboarded, with video answers scored against job rubrics",
        ],
        tags: ["Claude", "RAG", "MCP", "Ruby on Rails", "Sidekiq", "MongoDB", "Redis", "Next.js"],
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
        number: "02",
        title: "AI Voice Agent Platform",
        subtitle: null,
        live: false,
        demo: null,
        description:
          "Staff practise real conversations with an AI voice agent, then get feedback and coaching.",
        details: [
          { label: "Problem", text: "Hard conversations, such as customer handling or manager coaching, are difficult to rehearse and to give consistent feedback on." },
          { label: "My role", text: "Took over a basic setup and built out the platform." },
          { label: "Decisions", text: "Keep each client's scenarios and scoring isolated, manage agents as code across dev, staging and production, and keep the voice provider swappable." },
          { label: "Result", text: "In live use by 3 clients." },
        ],
        highlights: [
          "Real-time calls with ElevenLabs over WebRTC, with silence handling, turn limits and resume after a dropped call",
          "Feedback that quotes the participant's own words, and a voice coach",
          "Per-attempt cost tracking and safety rules",
        ],
        tags: ["ElevenLabs", "Claude", "WebRTC", "Next.js", "TypeScript", "MCP"],
      },
      {
        number: "03",
        title: "Jombay Mobile Apps",
        subtitle: "iDev and Assessment",
        live: false,
        demo: null,
        description:
          "Two Flutter apps: one where candidates take assessments from an invite link, and one where employees follow development plans.",
        details: [
          { label: "Problem", text: "Candidates and employees need assessments and learning that work on their own phones, including recording video and audio." },
          { label: "My role", text: "Built core features in both apps, on team codebases." },
          { label: "Decisions", text: "Cache data locally in Realm and sync changes, and upload interview video in chunks with validation on the server." },
          { label: "Result", text: "10,000+ downloads each." },
        ],
        highlights: [
          "Async video interviews, case study recording and proctoring with face detection",
          "Zoom Video SDK live sessions with attendance tracking",
          "Offline data and sync, push notifications and deep links",
        ],
        tags: ["Flutter", "Riverpod", "Realm", "Firebase", "Zoom Video SDK", "Branch.io"],
      },
      {
        number: "04",
        title: "Pre-sales Assistant",
        subtitle: null,
        live: false,
        demo: null,
        description:
          "An internal tool that searches 200+ documents and past engagement data to suggest approach notes and pricing. 90%+ answer relevance in internal testing and about 60% less proposal preparation time.",
        highlights: [],
        tags: ["Claude", "RAG", "AWS Bedrock", "Ruby on Rails", "Next.js"],
      },
    ],
  },
  {
    heading: "Personal and freelance",
    projects: [
      {
        number: "05",
        title: "DocProof",
        subtitle: "Live Demo",
        live: true,
        demo: "https://docproof-ai.vercel.app",
        proof: {
          text: "Tested on 50 questions across two projects: 48 passed in the latest runs. I tuned it on these same questions.",
          href: "https://docproof-ai.vercel.app/#evals",
        },
        description:
          "Ask questions about a set of documents and get answers that cite the passage they came from. Try the HR policy assistant, built on a made-up company's policies, or the onboarding assistant for new developers.",
        highlights: [
          "Upload PDF, DOCX, Markdown or text; each project has its own documents and instructions (admin only in the demo)",
          "Vector search in Postgres with pgvector, reordered by Cohere Rerank",
          "Says so when the documents don't cover a question",
          "A test suite per project scores answers for correctness, invented facts and citations",
          "Visitor rate limits, backup API keys, and tests run in CI on every push",
        ],
        tags: ["RAG", "FastAPI", "Postgres", "pgvector", "Gemini", "Cohere Rerank", "Next.js"],
      },
      {
        number: "06",
        title: "Event Planning and Booking App",
        subtitle: null,
        live: false,
        demo: null,
        description:
          "Freelance Flutter app, built on my own, to find vendors for weddings and other functions, check free dates, book and pay.",
        highlights: [],
        tags: ["Flutter", "Riverpod", "PayU"],
      },
      {
        number: "07",
        title: "Location-Based Dating App",
        subtitle: null,
        live: false,
        demo: null,
        description:
          "Freelance Flutter app, built on my own, with check-in based nearby discovery, ghost mode, chat and subscriptions.",
        highlights: [],
        tags: ["Flutter", "Firebase", "RevenueCat"],
      },
      {
        number: "08",
        title: "Kundli Match",
        subtitle: null,
        live: false,
        demo: null,
        description:
          "Personal offline Android app that reads a biodata photo or PDF and calculates a horoscope match score. In testing.",
        highlights: [],
        tags: ["Flutter", "ML Kit"],
      },
      {
        number: "09",
        title: "Fitness OS",
        subtitle: null,
        live: false,
        demo: null,
        description:
          "Personal offline-first Android coaching app with rule-based workout and meal plans.",
        highlights: [],
        tags: ["Flutter", "Drift"],
      },
    ],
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
            <span>01</span>
            <span>Projects</span>
          </div>
        </motion.div>

        <div>
          {GROUPS.map((group) => (
            <div key={group.heading}>
              <h3
                className="text-[11px] font-medium tracking-[0.15em] uppercase pt-10 pb-4"
                style={{ color: "var(--fg)", borderBottom: "1px solid var(--border)" }}
              >
                {group.heading}
              </h3>
              {group.projects.map((project, i) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: Math.min(i, 3) * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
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
                      <h4
                        className="font-display font-bold transition-colors duration-300"
                        style={{ fontSize: "clamp(18px, 2vw, 24px)", color: "var(--fg)" }}
                      >
                        {project.title}
                      </h4>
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

                {project.proof && (
                  <p className="text-sm leading-relaxed max-w-3xl mb-6">
                    {project.proof.text}{" "}
                    <a href={project.proof.href} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--accent)" }}>See the eval results ↗</a>
                  </p>
                )}

                {/* Case study */}
                {project.details && (
                  <dl className="mb-6 max-w-2xl space-y-3 text-sm leading-relaxed">
                    {project.details.map((d) => (
                      <div key={d.label}>
                        <dt className="uppercase tracking-[0.12em] text-[10px] mb-1" style={{ color: "var(--fg)" }}>{d.label}</dt>
                        <dd style={{ color: "var(--muted)" }}>{d.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {/* Highlights */}
                {project.highlights.length > 0 && (
                <ul
                  className="mb-6 max-w-2xl list-disc pl-4 space-y-1.5 text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                )}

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
          ))}
        </div>
      </div>
    </section>
  );
}
