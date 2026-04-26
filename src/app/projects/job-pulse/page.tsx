"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import AnimatedSection from "@/components/AnimatedSection";

const architecture = [
  { id: "01", name: "Company Discovery Engine", desc: "Automated discovery with cascading search fallback, live ATS API validation, and DB upserts. Replaced manual data entry across 6 ATS integrations (Greenhouse, Lever, Workable, etc.).", tech: ["Python", "Requests", "PostgreSQL"] },
  { id: "02", name: "Multi-threaded Scraper", desc: "High-throughput pipeline scraping 600+ companies. Fault-tolerant with retry logic, rate limiting, and per-domain backoff. Handles differing auth flows, pagination, and JSON schemas.", tech: ["Python", "ThreadPoolExecutor", "httpx"] },
  { id: "03", name: "LLM Classification", desc: "Groq REST API + LLaMA 3.1 8B classifies each job listing: seniority level, tech stack extraction, role category. Filters irrelevant listings before they reach the digest.", tech: ["Groq API", "LLaMA 3.1 8B", "Pydantic"] },
  { id: "04", name: "Data Layer", desc: "PostgreSQL via Supabase. DB-first with filesystem fallback for reliability. Schema migrations managed with Alembic. JWT-secured REST API via Flask.", tech: ["PostgreSQL", "Supabase", "Flask", "Alembic"] },
  { id: "05", name: "Email Digest", desc: "Daily email with curated junior-dev opportunities, formatted and ranked. Delivered via SMTP. Configurable filters and unsubscribe flow.", tech: ["smtplib", "Jinja2 templates", "Cron"] },
  { id: "06", name: "Monitoring Dashboard", desc: "Real-time Flask dashboard showing KPIs: jobs ingested, classifications, email delivery history, pipeline run status, 7-day trend charts, ATS breakdown.", tech: ["Flask", "Chart.js", "PostgreSQL"] },
  { id: "07", name: "AWS Serverless Schedule", desc: "Lambda function + EventBridge rule triggers the scrape pipeline every 2 hours. CloudWatch for logs and alerting.", tech: ["AWS Lambda", "EventBridge", "CloudWatch"] },
  { id: "08", name: "CI/CD", desc: "GitHub Actions runs 24 pytest tests on every push. Blocks merge if tests fail. Deployed to Render on main branch push.", tech: ["GitHub Actions", "pytest", "Render"] },
];

const metrics = [
  { value: "600+", label: "Companies scraped" },
  { value: "8", label: "ATS integrations" },
  { value: "24", label: "Automated tests" },
  { value: "2h", label: "Scrape cadence" },
  { value: "6", label: "ATS auth flows" },
  { value: "9 months", label: "Running in prod" },
];

export default function JobPulsePage() {
  return (
    <article className="max-w-4xl mx-auto px-6 py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm mb-10"
        style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}
      >
        <ArrowLeft size={14} /> Projects
      </Link>

      <AnimatedSection>
        <p className="text-xs mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
          DATA ENGINEERING · BACKEND · LLM
        </p>
        <h1
          className="text-3xl md:text-4xl font-bold mb-4 leading-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Job-Pulse
          <br />
          <span style={{ color: "var(--accent)" }}>Job Intelligence Platform</span>
        </h1>
        <p className="text-lg mb-6 max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Automated job aggregation for the Israeli tech market — scrapes 600+ companies,
          classifies listings with an LLM, delivers curated digests to junior developers daily.
          Running in production since late 2024.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {["Python", "Flask", "PostgreSQL", "Supabase", "AWS Lambda", "EventBridge", "Groq", "LLaMA 3.1 8B", "GitHub Actions", "Render"].map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded border" style={{ color: "var(--text-muted)", borderColor: "var(--border)", background: "var(--bg-card)", fontFamily: "var(--font-geist-mono)" }}>
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://open-jobs-web-backend.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)", color: "#000", fontFamily: "var(--font-geist-mono)" }}
          >
            <ExternalLink size={14} /> Live Dashboard
          </a>
          <a
            href="https://github.com/NivDotan/Job-Pulse"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm"
            style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
          >
            <GithubIcon size={15} /> GitHub
          </a>
        </div>
      </AnimatedSection>

      <div className="my-10 border-t" style={{ borderColor: "var(--border)" }} />

      {/* Live site embed */}
      <AnimatedSection delay={0.08} className="mb-12">
        <div className="rounded-xl overflow-hidden border" style={{ borderColor: "var(--border)" }}>
          {/* Browser chrome */}
          <div
            className="flex items-center gap-2 px-4 py-2.5 border-b"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
            <a
              href="https://open-jobs-web-backend.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex-1 rounded text-xs px-3 py-1 max-w-sm truncate transition-colors hover:text-[var(--accent)]"
              style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}
            >
              open-jobs-web-backend.onrender.com
            </a>
            <a
              href="https://open-jobs-web-backend.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1 text-xs"
              style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
            >
              <ExternalLink size={12} /> Open
            </a>
          </div>
          {/* iframe */}
          <div className="relative overflow-hidden" style={{ height: "420px", background: "#fff" }}>
            <iframe
              src="https://open-jobs-web-backend.onrender.com/"
              title="Job-Pulse live dashboard"
              style={{
                width: "166.67%",
                height: "166.67%",
                transform: "scale(0.6)",
                transformOrigin: "top left",
                border: "none",
              }}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>
      </AnimatedSection>

      {/* Problem */}
      <AnimatedSection delay={0.1} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>The Problem</h2>
        <div className="space-y-3 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
          <p>
            The Israeli tech job market is fragmented across dozens of ATS platforms (Greenhouse, Lever, Workable, Comeet, and more).
            There is no single reliable aggregator for junior positions. Most job boards mix seniority levels,
            making signal-to-noise terrible for someone who just finished a degree.
          </p>
          <p>
            I built Job-Pulse to solve this for myself, then kept running it because it actually worked.
            It&apos;s scraped, classified, and delivered over 10,000 job listings since launch.
          </p>
        </div>
      </AnimatedSection>

      {/* Metrics */}
      <AnimatedSection delay={0.15} className="mb-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="p-4 rounded-xl border text-center"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <div className="text-2xl font-bold mb-1" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}>
                {m.value}
              </div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>{m.label}</div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Architecture */}
      <AnimatedSection delay={0.2} className="mb-12">
        <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--text)" }}>Architecture</h2>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
          Eight components, each independently deployable and testable.
        </p>

        <div className="flex flex-wrap gap-2 items-center mb-7 text-xs overflow-x-auto pb-2">
          {["Companies", "Scraper", "LLM Classifier", "DB / API", "Email Digest", "Dashboard", "AWS Schedule", "CI/CD"].map((s, i, arr) => (
            <div key={s} className="flex items-center gap-2">
              <span className="px-2 py-1 rounded whitespace-nowrap" style={{ background: "var(--bg-card)", color: "var(--accent)", border: "1px solid var(--accent)", fontFamily: "var(--font-geist-mono)" }}>
                {s}
              </span>
              {i < arr.length - 1 && <span style={{ color: "var(--text-dim)" }}>→</span>}
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {architecture.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="p-5 rounded-xl border"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <div className="flex items-start gap-4">
                <span className="text-xs shrink-0 mt-0.5" style={{ color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)" }}>{s.id}</span>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--text)" }}>{s.name}</h3>
                  <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.tech.map((t) => (
                      <span key={t} className="text-xs px-1.5 py-0.5 rounded" style={{ background: "var(--bg-secondary)", color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Engineering highlights */}
      <AnimatedSection delay={0.25} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>Engineering Highlights</h2>
        <div className="space-y-3">
          {[
            "Fault-tolerant access layer: DB-first, filesystem fallback. If the DB is unreachable the scraper still runs and writes to disk; sync happens on recovery.",
            "Cascading ATS discovery: tries the company's careers page URL, then falls back to ATS-specific APIs (Greenhouse /v1/boards/{id}/jobs, Lever etc.) with live validation before persisting.",
            "LLM prompt is deterministic — structured output via Pydantic models ensures the classifier never returns unparseable JSON regardless of LLaMA quirks.",
            "The 24 pytest tests cover the full ingestion path — scraper, classifier stub, DB write, and email renderer — not just unit-level pure functions.",
          ].map((l, i) => (
            <div key={i} className="flex gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
              <span style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}>0{i + 1}</span>
              <p>{l}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </article>
  );
}
