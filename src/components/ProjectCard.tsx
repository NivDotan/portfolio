"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
  index?: number;
}

export default function ProjectCard({ title, subtitle, description, tags, href, featured, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={href} className="group block h-full">
        <div
          className="h-full p-6 rounded-xl border transition-all duration-300 group-hover:-translate-y-1"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
        >
          {featured && (
            <span
              className="inline-block text-xs font-mono px-2 py-0.5 rounded mb-3"
              style={{
                background: "var(--accent-dim)",
                color: "var(--accent)",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              Featured
            </span>
          )}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <p className="text-xs mb-1" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
                {subtitle}
              </p>
              <h3 className="text-lg font-semibold leading-snug mb-3" style={{ color: "var(--text)" }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {description}
              </p>
            </div>
            <ArrowUpRight
              size={18}
              className="shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: "var(--accent)" }}
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            {tags.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded"
                style={{
                  background: "var(--bg-secondary)",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-geist-mono)",
                  border: "1px solid var(--border)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
