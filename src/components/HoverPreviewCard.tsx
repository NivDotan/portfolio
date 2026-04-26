"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
  previewContent: React.ReactNode;
  externalLink?: { label: string; url: string };
  urlLabel?: string;
  index?: number;
}

export default function HoverPreviewCard({
  title,
  subtitle,
  description,
  tags,
  href,
  previewContent,
  externalLink,
  urlLabel,
  index = 0,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="rounded-2xl border overflow-hidden transition-all duration-300 group"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
      >
        {/* Browser chrome + preview — clicking goes to case study */}
        <Link href={href} className="block">
          <div
            className="relative overflow-hidden"
            style={{ height: "280px", background: "var(--bg-secondary)" }}
          >
            {/* Browser chrome bar */}
            <div
              className="flex items-center gap-1.5 px-4 py-2.5 border-b"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
              <div
                className="ml-3 flex-1 rounded text-base px-3 py-1 max-w-48"
                style={{ background: "var(--bg-secondary)", color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)" }}
              >
                {urlLabel ?? href.replace("/projects/", "").replace("-", " ")}
              </div>
            </div>

            {/* Preview area — zooms on hover */}
            <div className="transition-transform duration-500 group-hover:scale-105 origin-top h-full">
              {previewContent}
            </div>

            {/* Hover overlay */}
            <div
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ background: "rgba(10,10,10,0.55)", backdropFilter: "blur(2px)", marginTop: "36px" }}
            >
              <span
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
                style={{ background: "var(--accent)", color: "#000" }}
              >
                View Case Study <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </Link>

        {/* Info */}
        <div className="p-6">
          <p className="text-xs mb-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
            {subtitle}
          </p>
          <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text)" }}>
            {title}
          </h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded"
                style={{
                  background: "var(--bg-secondary)",
                  color: "var(--text-dim)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-geist-mono)",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action row */}
          <div className="flex items-center gap-3 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
            <Link
              href={href}
              className="text-sm font-medium flex items-center gap-1.5 transition-colors hover:opacity-80"
              style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
            >
              Case Study <ArrowUpRight size={13} />
            </Link>
            {externalLink && (
              <a
                href={externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-sm flex items-center gap-1.5 px-3 py-1 rounded-lg border transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                style={{ color: "var(--text-muted)", borderColor: "var(--border)", fontFamily: "var(--font-geist-mono)" }}
              >
                <ExternalLink size={12} /> {externalLink.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
