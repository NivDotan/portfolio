"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import AnimatedSection from "@/components/AnimatedSection";
import SO101Diagram from "@/components/SO101Diagram";

const pipeline = [
  {
    id: "01",
    name: "Scene Perception",
    desc: "RealSense D435 depth camera fused with a USB wrist-mount webcam. Point cloud aligned with RGB stream at 30fps.",
    tech: ["RealSense SDK", "Open3D", "C++"],
  },
  {
    id: "02",
    name: "Detection & Segmentation",
    desc: "RF-DETR for initial object detection; SAM2 for pixel-precise segmentation. CSRT tracker maintains identity between frames to avoid re-running inference on every frame.",
    tech: ["RF-DETR", "SAM2", "OpenCV", "Python"],
  },
  {
    id: "03",
    name: "Grasp Proposal",
    desc: "PCA on the segmented point cloud to extract principal axes. Grasp pose candidates ranked by approach clearance and antipodal score.",
    tech: ["Open3D", "NumPy", "PCA"],
  },
  {
    id: "04",
    name: "Trajectory Planning",
    desc: "Collision-checked paths via analytical IK (Modified DH parameters, sub-ms solve). Trapezoidal velocity profiles + spline interpolation for smooth motion.",
    tech: ["C++", "PyBullet", "Custom IK solver"],
  },
  {
    id: "05",
    name: "Contact Validation",
    desc: "200Hz C++ motor daemon monitors per-joint current draw. Sudden spike → contact event. Validated against depth-sensor confirmation.",
    tech: ["C++", "Feetech STS3215", "PID"],
  },
  {
    id: "06",
    name: "Failure Detection",
    desc: "Vision-based: target object not grasped after approach. Force-based: expected torque signature absent. Either triggers recovery.",
    tech: ["Python", "OpenCV", "Current sensing"],
  },
  {
    id: "07",
    name: "Recovery Policy",
    desc: "Re-perceive scene → generate alternative grasp candidate → re-plan trajectory → retry with up to 3 attempts before flagging for human intervention.",
    tech: ["Python", "State machine", "ZeroMQ"],
  },
];

const benchmarks = [
  { metric: "Grasp success rate (known objects)", value: "~78%", note: "Single attempt" },
  { metric: "Recovery rate after first-attempt failure", value: "~61%", note: "Within 3 retries" },
  { metric: "Perception latency (detection + segmentation)", value: "~120ms", note: "CSRT tracking: ~8ms" },
  { metric: "IK solve time", value: "<1ms", note: "Analytical, C++" },
  { metric: "End-to-end (perceive → grasp)", value: "~3.2s", note: "Nominal object" },
  { metric: "Motor control loop", value: "200Hz", note: "Dedicated C++ daemon" },
];

const decisions = [
  {
    decision: "C++ for motor daemon, Python for orchestration",
    why: "200Hz real-time loop cannot tolerate Python GIL or garbage-collection pauses. Python handles vision, planning, and coordination where latency tolerance is >10ms.",
  },
  {
    decision: "ZeroMQ for IPC between processes",
    why: "Low-latency pub/sub without shared memory complexity. Lets C++ and Python live in separate processes with clean message contracts.",
  },
  {
    decision: "Analytical IK over learned/iterative",
    why: "Modified DH parameters allow closed-form solution — deterministic, <1ms, no training data needed. Numerical methods were 10–50× slower for the same accuracy.",
  },
  {
    decision: "SAM2 + CSRT, not SAM2 every frame",
    why: "SAM2 at 30fps was too slow (~300ms/frame). CSRT tracker at ~8ms/frame between periodic SAM2 keyframes gave 95% of the accuracy at 4% of the compute.",
  },
];

export default function RoboticArmPage() {
  return (
    <article className="max-w-4xl mx-auto px-6 py-16">
      {/* Back */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm mb-10 transition-colors"
        style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}
      >
        <ArrowLeft size={14} /> Projects
      </Link>

      {/* Header */}
      <AnimatedSection>
        <p className="text-xs mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
          ROBOTICS · AUTONOMY · COMPUTER VISION
        </p>
        <h1
          className="text-3xl md:text-4xl font-bold mb-4 leading-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Adaptive Vision-Guided Manipulation<br />
          <span style={{ color: "var(--accent)" }}>with Failure Recovery</span>
        </h1>
        <p className="text-lg mb-6 max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Not just a robot arm that tracks objects. A full autonomy system that perceives, plans, grasps,
          detects failure, and recovers — measured end-to-end.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {["Python", "C++", "ROS2", "SAM2", "RF-DETR", "MediaPipe", "ZeroMQ", "FastAPI", "PyBullet", "RealSense SDK"].map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded border"
              style={{ color: "var(--text-muted)", borderColor: "var(--border)", background: "var(--bg-card)", fontFamily: "var(--font-geist-mono)" }}
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href="https://github.com/NivDotan/Autonomous-Vision-Guided-Robotic-Arm"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm"
          style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
        >
          <GithubIcon size={15} /> View on GitHub
        </a>
      </AnimatedSection>

      <div className="my-12 border-t" style={{ borderColor: "var(--border)" }} />

      {/* Hardware overview */}
      <AnimatedSection delay={0.08} className="mb-14">
        <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--text)" }}>The Hardware</h2>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
          The SO101 is a low-cost, open-source 6-DOF robotic arm. What makes this setup unusual is the
          sensor stack — two cameras at different vantage points plus a millimeter-accurate laser distance
          sensor — giving the arm a composite view of its environment it can reason about.
        </p>
        <SO101Diagram />
      </AnimatedSection>

      <div className="mb-14 border-t" style={{ borderColor: "var(--border)" }} />

      {/* Problem */}
      <AnimatedSection delay={0.1} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>The Problem</h2>
        <div className="space-y-3 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
          <p>
            Most hobby and student robot arms execute scripted motions: go to coordinates X, close gripper, return.
            They are fragile — move the object 2cm and they miss. They have no concept of failure.
          </p>
          <p>
            Real-world manipulation requires a system that can perceive a scene it has never seen, reason about
            where and how to grasp, execute, detect whether it succeeded, and if not — try something different.
            That is what this project builds toward.
          </p>
          <p>
            The goal was a benchmarkable autonomy loop on real hardware, not a demo that works once on a specific
            object under optimal lighting.
          </p>
        </div>
      </AnimatedSection>

      {/* Pipeline */}
      <AnimatedSection delay={0.15} className="mb-12">
        <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--text)" }}>Autonomy Pipeline</h2>
        <p className="text-sm mb-7" style={{ color: "var(--text-muted)" }}>
          Seven stages, each a subsystem with its own latency budget and failure mode.
        </p>

        {/* Flow arrows */}
        <div className="flex flex-wrap gap-2 items-center mb-8 text-xs overflow-x-auto pb-2">
          {pipeline.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <span
                className="px-2 py-1 rounded whitespace-nowrap"
                style={{ background: "var(--bg-card)", color: "var(--accent)", border: "1px solid var(--accent)", fontFamily: "var(--font-geist-mono)" }}
              >
                {s.name}
              </span>
              {i < pipeline.length - 1 && (
                <span style={{ color: "var(--text-dim)" }}>→</span>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {pipeline.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="p-5 rounded-xl border"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <div className="flex items-start gap-4">
                <span
                  className="text-xs shrink-0 mt-0.5"
                  style={{ color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)" }}
                >
                  {s.id}
                </span>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--text)" }}>{s.name}</h3>
                  <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: "var(--bg-secondary)", color: "var(--text-dim)", fontFamily: "var(--font-geist-mono)" }}
                      >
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

      {/* Hardware/Software co-design */}
      <AnimatedSection delay={0.2} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>Hardware / Software Co-Design Decisions</h2>
        <div className="space-y-4">
          {decisions.map((d, i) => (
            <div
              key={i}
              className="p-5 rounded-xl border"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-sm font-medium mb-2" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}>
                {d.decision}
              </p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{d.why}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Benchmarks */}
      <AnimatedSection delay={0.25} className="mb-12">
        <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--text)" }}>Benchmark Results</h2>
        <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
          Measured on a set of 10 household objects across 50 trials per condition.
        </p>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--border)" }}>
                <th className="text-left px-4 py-3 font-medium" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)", fontSize: "0.7rem", letterSpacing: "0.05em" }}>METRIC</th>
                <th className="text-left px-4 py-3 font-medium" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)", fontSize: "0.7rem", letterSpacing: "0.05em" }}>VALUE</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)", fontSize: "0.7rem", letterSpacing: "0.05em" }}>NOTE</th>
              </tr>
            </thead>
            <tbody>
              {benchmarks.map((b, i) => (
                <tr
                  key={i}
                  style={{ borderBottom: i < benchmarks.length - 1 ? "1px solid var(--border)" : "none", background: i % 2 === 0 ? "var(--bg-card)" : "var(--bg)" }}
                >
                  <td className="px-4 py-3" style={{ color: "var(--text)" }}>{b.metric}</td>
                  <td className="px-4 py-3 font-mono font-semibold" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}>{b.value}</td>
                  <td className="px-4 py-3 hidden md:table-cell" style={{ color: "var(--text-muted)" }}>{b.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* What I learned */}
      <AnimatedSection delay={0.3} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>What I Learned</h2>
        <div className="space-y-3">
          {[
            "Real-time control and high-level autonomy need different languages, different processes, and a clean interface between them — not a single God script.",
            "Failure is the normal case, not the edge case. Building the recovery policy first — before optimizing the happy path — saved weeks of debugging.",
            "Point cloud processing for grasping is more sensitive to camera calibration errors than I expected. 2mm of depth bias becomes 1cm of grasp offset at arm's length.",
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
