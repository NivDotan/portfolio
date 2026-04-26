"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import HoverPreviewCard from "@/components/HoverPreviewCard";
import LiveSitePreview from "@/components/previews/LiveSitePreview";
import RoboticArmPreview from "@/components/previews/RoboticArmPreview";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            className="text-4xl md:text-6xl font-bold leading-tight mb-5"
            style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
          >
            Niv Dotan
          </h1>

          <p
            className="text-xl md:text-2xl mb-6 font-medium"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}
          >
            Robotics{" "}
            <span style={{ color: "var(--text-dim)" }}>·</span>{" "}
            Backend{" "}
            <span style={{ color: "var(--text-dim)" }}>·</span>{" "}
            Data Engineering
          </p>

          <p className="text-base max-w-xl mb-8 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            DataOps engineer at Zim Integrated Shipping.  <br />
            Building autonomous robotic systems on the side.  <br />
            B.Sc. Computer Science @ Open University of Israel.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              View Projects <ArrowRight size={16} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm border"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm border"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              Contact
            </Link>
          </div>

          <div className="flex gap-5">
            <a href="https://github.com/NivDotan" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              <GithubIcon size={20} />
            </a>
            <a href="https://linkedin.com/in/niv-dotan" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              <LinkedinIcon size={20} />
            </a>
            <a href="mailto:nivdotan123@gmail.com" style={{ color: "var(--text-muted)" }}>
              <Mail size={20} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Featured project previews */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p
              className="text-xs mb-2"
              style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}
            >
              SELECTED WORK
            </p>
            <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>Featured Projects</h2>
          </div>
          <Link
            href="/projects"
            className="text-sm flex items-center gap-1"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}
          >
            All projects <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <HoverPreviewCard
            index={0}
            title="Adaptive Vision-Guided Manipulation System"
            subtitle="Robotics · Autonomy · Computer Vision"
            description="Full autonomous pipeline on a real 6-DOF arm. Perceives, plans, grasps, detects failure, and recovers. C++ 200Hz motor daemon + SAM2 + RealSense depth camera."
            tags={["Python", "C++", "ROS2", "SAM2", "RF-DETR", "ZeroMQ"]}
            href="/projects/robotic-arm"
            urlLabel="Robot Arm"
            previewContent={<RoboticArmPreview />}
          />
          <HoverPreviewCard
            index={1}
            title="Job-Pulse — Job Intelligence Platform"
            subtitle="Data Engineering · Backend · LLM"
            description="Scrapes 600+ Israeli tech companies across 8 ATS systems, classifies with LLaMA 3.1 8B, emails curated junior-dev digests daily. Running in production."
            tags={["Python", "Flask", "PostgreSQL", "AWS Lambda", "Groq", "GitHub Actions"]}
            href="/projects/job-pulse"
            urlLabel="Job Pulse"
            previewContent={<LiveSitePreview url="https://open-jobs-web-backend.onrender.com/" screenshotSrc="/job-pulse-screenshot.png" />}
            externalLink={{ label: "Live Dashboard", url: "https://open-jobs-web-backend.onrender.com/" }}
          />
        </div>
      </section>

      {/* Third project — Solar Flares */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <ProjectCard
          title="Multi-Class Solar Flare Prediction"
          subtitle="Data Science · Time Series · ML"
          description="5-class solar flare forecasting using LightGBM, BiLSTM, and MiniRocket on a 72h/24h window. Honest postmortem on dataset limitations."
          tags={["Python", "LightGBM", "BiLSTM", "MiniRocket", "Jupyter"]}
          href="/projects/solar-flares"
          index={0}
        />
      </section>

      {/* Companies strip */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t pb-20"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-6xl mx-auto px-6 pt-12">
          <p
            className="text-xs text-center mb-8"
            style={{ color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}
          >
            EXPERIENCE AT
          </p>
          <div className="flex flex-wrap justify-center gap-10">
            {["Zim Integrated Shipping", "Rafael Advanced Defense Systems", "Open University of Israel"].map((c) => (
              <span key={c} className="text-sm" style={{ color: "var(--text-muted)" }}>{c}</span>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  );
}
