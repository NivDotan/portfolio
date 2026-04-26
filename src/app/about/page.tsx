"use client";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const skills = [
  {
    category: "Languages",
    items: [
      { name: "Python", level: "prod" },
      { name: "SQL", level: "prod" },
      { name: "C/C++", level: "prod" },
      { name: "JavaScript / TypeScript", level: "proficient" },
      { name: "Java", level: "proficient" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Flask / FastAPI", level: "prod" },
      { name: "REST APIs", level: "prod" },
      { name: "PostgreSQL / Oracle", level: "prod" },
      { name: "Redis", level: "proficient" },
      { name: "JWT / Auth", level: "prod" },
    ],
  },
  {
    category: "Data & ETL",
    items: [
      { name: "ETL Pipelines", level: "prod" },
      { name: "Apache Spark", level: "proficient" },
      { name: "Apache Airflow", level: "proficient" },
      { name: "Supabase", level: "prod" },
      { name: "PL/SQL", level: "prod" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS Lambda / EventBridge", level: "prod" },
      { name: "Docker", level: "prod" },
      { name: "GitHub Actions", level: "prod" },
      { name: "AWS EC2 / CloudWatch", level: "proficient" },
      { name: "Linux / Bash", level: "prod" },
    ],
  },
  {
    category: "Robotics & ML",
    items: [
      { name: "ROS2", level: "proficient" },
      { name: "OpenCV / RealSense SDK", level: "prod" },
      { name: "SAM2 / RF-DETR", level: "proficient" },
      { name: "LightGBM / PyTorch", level: "proficient" },
      { name: "ZeroMQ", level: "prod" },
    ],
  },
];

const levelColor: Record<string, string> = {
  prod: "var(--accent)",
  proficient: "#4a9eff",
  used: "var(--text-dim)",
};

const levelLabel: Record<string, string> = {
  prod: "Production",
  proficient: "Proficient",
  used: "Used",
};

const timeline = [
  { year: "2017–2020", role: "Full Military Service", org: "" },
  { year: "2021–2024", role: "Student Developer", org: "Rafael Advanced Defense Systems" },
  { year: "2022–", role: "B.Sc. Computer Science", org: "Open University of Israel (exp. July 2026)" },
  { year: "2024–now", role: "DataOps Engineer — Data Migration", org: "Zim Integrated Shipping Services" },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <AnimatedSection>
        <p className="text-xs mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
          ABOUT
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: "var(--text)" }}>
          Systems thinker. Production engineer. Builder.
        </h1>
      </AnimatedSection>

      {/* Story */}
      <AnimatedSection delay={0.1} className="mb-14">
        <div className="space-y-4 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
          <p>
            I started in backend work at Rafael Advanced Defense Systems during my studies — automating data workflows,
            optimizing PostgreSQL models, and learning what &quot;production&quot; actually means. Three years later I joined
            Zim Integrated Shipping, where I now design and maintain 5 production-grade ETL pipelines processing
            3M+ records per day into an on-prem Oracle data warehouse. I&apos;ve led CI/CD orchestration for 9 schema
            migration releases, all zero-downtime.
          </p>
          <p>
            Outside work, I build things that push me into uncomfortable territory. Job-Pulse started because finding
            junior dev jobs in Israel was painful — it&apos;s now a live platform scraping 600+ companies, classifying
            results with an LLM, and emailing curated digests daily. The robotic arm started as a &quot;let&apos;s see if I
            can do inverse kinematics in C++&quot; and grew into a full autonomy system with vision, grasp planning,
            and failure recovery.
          </p>
          <p>
            I&apos;m trilingual (Hebrew, French, English) and finishing my B.Sc. in Computer Science in July 2026.
          </p>
        </div>
      </AnimatedSection>

      {/* Timeline */}
      <AnimatedSection delay={0.15} className="mb-14">
        <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--text)" }}>Timeline</h2>
        <div className="relative space-y-0">
          {timeline.map((t, i) => (
            <div key={i} className="flex gap-6 group">
              <div className="flex flex-col items-center">
                <div
                  className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                  style={{ background: i === timeline.length - 1 ? "var(--accent)" : "var(--border)" }}
                />
                {i < timeline.length - 1 && (
                  <div className="w-px flex-1 mt-1" style={{ background: "var(--border)" }} />
                )}
              </div>
              <div className="pb-7">
                <p className="text-xs mb-0.5" style={{ color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)" }}>
                  {t.year}
                </p>
                <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{t.role}</p>
                {t.org && (
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>{t.org}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Skills matrix */}
      <AnimatedSection delay={0.2} className="mb-14">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>Skills</h2>
          <div className="flex gap-4 text-xs" style={{ fontFamily: "var(--font-geist-mono)" }}>
            {Object.entries(levelLabel).map(([k, v]) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ background: levelColor[k] }} />
                <span style={{ color: "var(--text-muted)" }}>{v}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {skills.map((group) => (
            <div
              key={group.category}
              className="p-5 rounded-xl border"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p
                className="text-xs mb-4"
                style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.08em" }}
              >
                {group.category.toUpperCase()}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: "var(--text)" }}>{item.name}</span>
                    <span
                      className="text-xs px-2 py-0.5 rounded"
                      style={{
                        color: levelColor[item.level],
                        background: `${levelColor[item.level]}18`,
                        fontFamily: "var(--font-geist-mono)",
                      }}
                    >
                      {levelLabel[item.level]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* CV downloads */}
      <AnimatedSection delay={0.25}>
        <h2 className="text-xl font-semibold mb-5" style={{ color: "var(--text)" }}>Download CV</h2>
        <div className="flex flex-wrap gap-4">
          <a
            href="/cv-backend.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors"
            style={{ borderColor: "var(--accent)", color: "var(--accent)", background: "var(--accent-dim)" }}
          >
            <Download size={15} /> Backend Engineer CV
          </a>
          <a
            href="/cv-data.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <Download size={15} /> Data Engineer CV
          </a>
        </div>
        <p className="text-xs mt-3" style={{ color: "var(--text-dim)" }}>
          Place your PDF files in <code className="text-xs" style={{ fontFamily: "var(--font-geist-mono)" }}>/public/cv-backend.pdf</code> and <code className="text-xs" style={{ fontFamily: "var(--font-geist-mono)" }}>/public/cv-data.pdf</code>
        </p>
      </AnimatedSection>
    </div>
  );
}
