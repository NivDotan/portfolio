"use client";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";

const allProjects = [
  {
    title: "Adaptive Vision-Guided Manipulation System",
    subtitle: "Robotics · Autonomy · Computer Vision",
    description:
      "Full autonomous pipeline: scene perception → grasp proposal → trajectory planning → contact validation → failure detection → recovery. Real 6-DOF arm, RealSense D435, 200Hz C++ control loop.",
    tags: ["Python", "C++", "ROS2", "SAM2", "RF-DETR", "MediaPipe", "ZeroMQ"],
    href: "/projects/robotic-arm",
    featured: true,
  },
  {
    title: "Job-Pulse — Job Intelligence Platform",
    subtitle: "Data Engineering · Backend · LLM",
    description:
      "Scrapes 600+ Israeli tech companies, classifies with LLaMA 3.1 8B via Groq, emails curated junior-dev digests daily. AWS Lambda + EventBridge, CI/CD with 24 pytest tests.",
    tags: ["Python", "Flask", "PostgreSQL", "AWS Lambda", "LLaMA", "GitHub Actions"],
    href: "/projects/job-pulse",
    featured: true,
  },
  {
    title: "Multi-Class Solar Flare Prediction",
    subtitle: "Data Science · Time Series · ML",
    description:
      "5-class solar flare forecasting using LightGBM, BiLSTM, and MiniRocket on a 72h/24h window. Honest postmortem on dataset limitations and what would improve it.",
    tags: ["Python", "LightGBM", "BiLSTM", "MiniRocket", "Jupyter"],
    href: "/projects/solar-flares",
  },
  {
    title: "Encrypted File Transfer Service",
    subtitle: "Systems · Networking · Security",
    description:
      "Secure C++ + Python client-server app supporting 50 concurrent clients. AES-CBC symmetric + RSA asymmetric encryption, multithreaded protocol, 99.9% file integrity verification.",
    tags: ["C++", "Python", "AES-CBC", "RSA", "Multithreading", "Sockets"],
    href: "/projects",
  },
  {
    title: "Two-Pass Macro Assembler",
    subtitle: "Systems · Compilers · C",
    description:
      "Full two-pass macro assembler written in ANSI C90 for the Open University of Israel. Macro expansion, symbol table, binary output.",
    tags: ["C", "ANSI C90", "Assembler", "Compilers"],
    href: "https://github.com/NivDotan/OpenU-C-Project",
  },
  {
    title: "BiggerPockets Data Bots",
    subtitle: "Automation · Scraping · Python",
    description:
      "Python bots that scrape and automate actions on BiggerPockets, the real-estate investing community platform.",
    tags: ["Python", "Scraping", "Automation"],
    href: "https://github.com/NivDotan/BiggerPocketBots",
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <AnimatedSection>
        <p className="text-xs mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
          WORK
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
          Projects
        </h1>
        <p className="text-base mb-12 max-w-xl" style={{ color: "var(--text-muted)" }}>
          Production systems, autonomy research, and experiments. From firmware to data pipelines.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {allProjects.map((p, i) => (
          <ProjectCard key={p.href + p.title} {...p} index={i} />
        ))}
      </div>
    </div>
  );
}
