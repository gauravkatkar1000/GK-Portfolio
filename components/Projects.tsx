"use client";

import { motion } from "framer-motion";

type Project = {
  number: string;
  title: string;
  subtitle: string | null;
  live: boolean;
  demo: string | null;
  proof?: { text: string; href: string }; // shown on the card
  code?: string; // public repository
  description: string;
  details?: { label: string; text: string }[];
  visual?: string[];
  wide?: boolean;
  highlights: string[];
  tags: string[];
};

const GROUPS: { heading: string; projects: Project[] }[] = [
  {
    heading: "Work at Jombay",
    projects: [
      {
        number: "01",
        title: "Jombay.ai Platform",
        visual: ["Client data", "Ingestion", "Workflows", "Chatbot and dashboards"],
        subtitle: null,
        live: false,
        demo: null,
        description:
          "The company's multi-tenant AI platform: a chatbot over company data, a workflow engine, data ingestion and dashboards, with each client's data and access rules kept separate.",
        details: [
          { label: "Problem", text: "Client companies need to question their own data, automate processes and bring in data from other systems, without one user or client seeing another's data." },
          { label: "My role", text: "Improved the platform architecture, and built core parts of the workflow engine and data ingestion." },
          { label: "Decisions", text: "Compute restricted totals on the server instead of asking the model to. Hand record lookups to a cheaper sub-agent behind a feature flag. Keep the tool definitions stable so prompt caching works." },
          { label: "Result", text: "400+ live pipelines across 20+ clients and 1M+ records synced. LLM cost cut by 30%." },
        ],
        highlights: [
          "Chatbot: permission-aware retrieval, memory, guardrails, answer verification and a 15-stage request pipeline",
          "Workflows: 20+ node types, parallel runs, approvals, retries and step-level history",
          "Ingestion: SAP SuccessFactors connector with delta sync, field mapping and batch tracking",
          "Succession planning on the platform: 300+ candidates across 50+ roles, scored with code-applied weights and evidence-backed AI assessment",
          "Recruitment screening on the platform: 1,000+ candidates onboarded, with video answers scored against job rubrics",
        ],
        tags: ["Claude", "RAG", "MCP", "Ruby on Rails", "Sidekiq", "MongoDB", "Redis", "Next.js"],
      },
      {
        number: "02",
        title: "AI Voice Agent Platform",
        visual: ["Scenario", "Live voice call", "Transcript", "Feedback and coaching"],
        subtitle: null,
        live: false,
        demo: null,
        description:
          "Staff practise real conversations with an AI voice agent, then get feedback and coaching.",
        details: [
          { label: "Problem", text: "Hard conversations, such as customer handling or manager coaching, are difficult to rehearse and to give consistent feedback on." },
          { label: "My role", text: "Built out the platform: live calls, feedback and coaching." },
          { label: "Decisions", text: "Keep each client's scenarios and scoring isolated, manage agents as code across dev, staging and production, and keep the voice provider swappable." },
          { label: "Result", text: "In live use by multiple clients." },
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
        visual: ["Invite link", "Assessment on phone", "Local cache", "Sync to server"],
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
        subtitle: "Internal tool at Jombay",
        wide: true,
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
        code: "https://github.com/gauravkatkar1000/docproof",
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
        subtitle: "Freelance work during college",
        live: false,
        demo: null,
        description:
          "Flutter app, built on my own, to find vendors for weddings and other functions, check free dates, book and pay.",
        highlights: [],
        tags: ["Flutter", "Riverpod", "PayU"],
      },
      {
        number: "07",
        title: "Location-Based Dating App",
        subtitle: "Freelance work during college",
        live: false,
        demo: null,
        description:
          "Flutter app, built on my own, with check-in based nearby discovery, ghost mode, chat and subscriptions.",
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

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 mt-auto pt-5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="text-[11px] px-2.5 py-1 rounded-full"
          style={{ background: "var(--subtle)", color: "var(--muted)" }}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function DemoLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block self-start mt-4 rounded-md px-4 py-2 text-sm font-semibold"
      style={{ background: "var(--accent)", color: "var(--bg)" }}
    >
      Try it Live ↗
    </a>
  );
}

const [work, personal] = GROUPS;
export const JOMBAY_PROJECTS = work.projects.filter((p) => p.details);
// the internal tool, then the rest; the live demo has its own section above
const OTHER_PROJECTS = [
  ...work.projects.filter((p) => !p.details),
  ...personal.projects.filter((p) => !p.demo),
];

function CaseStudy({ project }: { project: Project }) {
  const main = project.details?.filter((d) => d.label !== "Decisions") ?? [];
  const decisions = project.details?.find((d) => d.label === "Decisions");
  return (
    <>
      {project.visual && (
        <ol className="flex flex-col sm:flex-row sm:items-stretch gap-2 my-6" aria-label="How it flows">
          {project.visual.map((step, i) => (
            <li key={step} className="flex flex-col sm:flex-row sm:flex-1 items-center gap-2">
              <span
                className="w-full h-full flex items-center justify-center text-center rounded-lg px-3 py-3 text-xs"
                style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
              >
                {step}
              </span>
              {i < project.visual!.length - 1 && (
                <span aria-hidden className="rotate-90 sm:rotate-0" style={{ color: "var(--accent)" }}>→</span>
              )}
            </li>
          ))}
        </ol>
      )}

      <dl className="grid gap-5 md:grid-cols-3 text-sm leading-relaxed">
        {main.map((d) => (
          <div key={d.label}>
            <dt className="uppercase tracking-[0.12em] text-[10px] mb-1.5" style={{ color: "var(--accent)" }}>{d.label}</dt>
            <dd style={{ color: "var(--muted)" }}>{d.text}</dd>
          </div>
        ))}
      </dl>

      <details className="mt-5 text-sm leading-relaxed">
        <summary className="cursor-pointer font-semibold" style={{ color: "var(--accent)" }}>
          Read the case study
        </summary>
        <div className="pt-4 space-y-4" style={{ color: "var(--muted)" }}>
          {decisions && (
            <p><strong style={{ color: "var(--fg)" }}>Decisions: </strong>{decisions.text}</p>
          )}
          <ul className="list-disc pl-4 space-y-1.5">
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>
      </details>
    </>
  );
}

export function ProjectCards({ projects, heading: Heading }: { projects: Project[]; heading: "h3" | "h4" }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => {
        const wide = Boolean(project.details) || Boolean(project.demo) || Boolean(project.wide);
        return (
          <motion.article
            key={project.number}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className={`flex flex-col rounded-2xl p-6 md:p-8 ${wide ? "md:col-span-2" : ""}`}
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <Heading className="font-display font-bold text-xl md:text-2xl mb-1">{project.title}</Heading>
            {project.subtitle && (
              <p className="text-[10px] tracking-[0.15em] uppercase mb-2" style={{ color: "var(--accent)" }}>{project.subtitle}</p>
            )}
            <p className="text-sm leading-relaxed max-w-3xl mt-2" style={{ color: "var(--muted)" }}>{project.description}</p>
            {project.proof && (
              <p className="text-sm leading-relaxed max-w-3xl mt-3">
                {project.proof.text}{" "}
                <a href={project.proof.href} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--accent)" }}>See the eval results ↗</a>
              </p>
            )}
            {project.details && <CaseStudy project={project} />}
            {project.demo && <DemoLink href={project.demo} />}
            {project.code && (
              <a href={project.code} target="_blank" rel="noopener noreferrer" className="self-start mt-3 text-sm underline" style={{ color: "var(--accent)" }}>
                View the code ↗
              </a>
            )}
            {project.demo && (
              <details open className="mt-4 text-sm leading-relaxed">
                <summary className="cursor-pointer" style={{ color: "var(--accent)" }}>How it works</summary>
                <ul className="list-disc pl-4 pt-3 space-y-1.5" style={{ color: "var(--muted)" }}>
                  {project.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </details>
            )}
            <Tags tags={project.tags} />
          </motion.article>
        );
      })}
    </div>
  );
}

const FEATURED = personal.projects.filter((p) => p.demo);

export function Featured() {
  return (
    <section id="featured" className="py-20 md:py-28" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        <div className="section-label">
          <span>01</span>
          <span>Featured Project</span>
        </div>
        <ProjectCards projects={FEATURED} heading="h3" />
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        <div className="section-label">
          <span>03</span>
          <span>Other Work</span>
        </div>
        <ProjectCards projects={OTHER_PROJECTS} heading="h3" />
      </div>
    </section>
  );
}
