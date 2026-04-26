"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "3M+", label: "records / day" },
  { value: "600+", label: "companies scraped" },
  { value: "200Hz", label: "control loop" },
  { value: "<1ms", label: "inverse kinematics" },
  { value: "5", label: "ETL pipelines" },
  { value: "35%", label: "query speedup" },
];

export default function StatBand() {
  return (
    <div
      className="border-y"
      style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            className="text-center"
          >
            <div
              className="text-2xl font-bold"
              style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
            >
              {s.value}
            </div>
            <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
