"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PipelineStep {
  label: string;
  detail: string;
}

interface Metric {
  value: string;
  label: string;
}

interface Props {
  index: number;
  tag: string;
  title: string;
  description: string;
  pipeline: PipelineStep[];
  metrics: Metric[];
  tags: string[];
  href: string;
  flip?: boolean;
}

export default function ProjectSpotlight({
  index,
  tag,
  title,
  description,
  pipeline,
  metrics,
  tags,
  href,
  flip,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border overflow-hidden"
      style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
    >
      <div className={`grid md:grid-cols-2 ${flip ? "md:[direction:rtl]" : ""}`}>
        {/* Left: info */}
        <div className={`p-8 flex flex-col gap-5 ${flip ? "md:[direction:ltr]" : ""}`}>
          <div>
            <p
              className="text-xs mb-2"
              style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}
            >
              {tag}
            </p>
            <h3 className="text-xl font-bold leading-snug mb-3" style={{ color: "var(--text)" }}>
              {title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {description}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="p-3 rounded-xl text-center"
                style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}
              >
                <div
                  className="text-lg font-bold"
                  style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
                >
                  {m.value}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded"
                style={{
                  background: "var(--bg-secondary)",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-geist-mono)",
                  border: "1px solid var(--border)",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-medium mt-auto transition-colors group"
            style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
          >
            Full case study
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Right: pipeline */}
        <div
          className={`p-8 border-t md:border-t-0 ${flip ? "md:border-r md:[direction:ltr]" : "md:border-l"}`}
          style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}
        >
          <p
            className="text-xs mb-5"
            style={{ color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.08em" }}
          >
            PIPELINE
          </p>
          <div className="space-y-0">
            {pipeline.map((step, i) => (
              <div key={step.label} className="flex gap-4">
                {/* Line + dot */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-2 h-2 rounded-full shrink-0 mt-1"
                    style={{
                      background: i === 0 ? "var(--accent)" : "var(--border)",
                      border: i === 0 ? "none" : "1px solid var(--text-dim)",
                    }}
                  />
                  {i < pipeline.length - 1 && (
                    <div
                      className="w-px flex-1 mt-1"
                      style={{ background: "var(--border)", minHeight: "20px" }}
                    />
                  )}
                </div>
                {/* Content */}
                <div className="pb-5">
                  <p className="text-xs font-semibold mb-0.5" style={{ color: "var(--text)", fontFamily: "var(--font-geist-mono)" }}>
                    {step.label}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
