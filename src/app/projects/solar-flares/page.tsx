"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import AnimatedSection from "@/components/AnimatedSection";

const models = [
  {
    name: "LightGBM (tabular)",
    result: "0.365 Macro-F1",
    best: true,
    desc: "72h window, 24h horizon. Best-performing. Feature engineering on raw SHARP parameters with manual lag features and rolling statistics.",
  },
  {
    name: "BiLSTM",
    result: "0.31 Macro-F1",
    best: false,
    desc: "Temporal neural network over 72h sequences. Underperformed LightGBM, likely due to insufficient training data for the recurrent pathway.",
  },
  {
    name: "MiniRocket",
    result: "0.29 Macro-F1",
    best: false,
    desc: "Time-series feature extractor with linear head. Fast to train but the extracted features did not capture the relevant solar dynamics.",
  },
  {
    name: "Transformer gates",
    result: "0.27 Macro-F1",
    best: false,
    desc: "Attention-based temporal model. Overfit quickly due to class imbalance and limited class-B/X samples in the training set.",
  },
];

const challenges = [
  { label: "Class imbalance", detail: "X-class (strongest) flares represent <0.5% of all events. Standard oversampling didn't help much — there are simply not enough real examples." },
  { label: "Noisy measurements", detail: "SHARP magnetogram parameters have known measurement artifacts near the limb and during flares themselves. No clean signal." },
  { label: "Overlapping class boundaries", detail: "The M-to-X transition is physically continuous. Classifying near the boundary is fundamentally ambiguous, even for domain experts." },
  { label: "Dataset size", detail: "Solar cycle 24 gives ~5 years of usable active-region data. Deep models need far more. This problem needs physics-informed priors, not just data scale." },
];

export default function SolarFlaresPage() {
  return (
    <article className="max-w-4xl mx-auto px-6 py-16">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm mb-10" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
        <ArrowLeft size={14} /> Projects
      </Link>

      <AnimatedSection>
        <p className="text-xs mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
          DATA SCIENCE · TIME SERIES · ML
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight" style={{ color: "var(--text)", letterSpacing: "-0.02em" }}>
          What I Learned Trying (and Partially Failing) to{" "}
          <span style={{ color: "var(--accent)" }}>Predict Solar Flares</span>
        </h1>
        <p className="text-lg mb-6 max-w-2xl" style={{ color: "var(--text-muted)" }}>
          5-class solar flare forecasting with a 72h window and 24h horizon. Best result: 0.365 Macro-F1.
          The gap between that and state-of-the-art taught me more than the models did.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {["Python", "LightGBM", "BiLSTM", "MiniRocket", "Transformers", "Jupyter", "scikit-learn"].map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded border" style={{ color: "var(--text-muted)", borderColor: "var(--border)", background: "var(--bg-card)", fontFamily: "var(--font-geist-mono)" }}>
              {t}
            </span>
          ))}
        </div>

        <a href="https://github.com/NivDotan/DS_Project" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}>
          <GithubIcon size={15} /> GitHub
        </a>
      </AnimatedSection>

      <div className="my-10 border-t" style={{ borderColor: "var(--border)" }} />

      {/* Problem */}
      <AnimatedSection delay={0.1} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>The Problem</h2>
        <div className="space-y-3 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
          <p>
            Solar flares are classified A, B, C, M, X by peak X-ray flux. Predicting the strongest class in a future
            24-hour window from SHARP magnetogram parameters of an active region is a well-studied but unsolved problem.
            The best operational systems achieve 50–60% Macro-F1 on this task.
          </p>
          <p>
            The challenge is not model sophistication — it&apos;s the data. Rare classes, noisy inputs, and physically
            continuous transitions between classes combine to make this one of the harder classification problems in
            applied ML.
          </p>
        </div>
      </AnimatedSection>

      {/* Models */}
      <AnimatedSection delay={0.15} className="mb-12">
        <h2 className="text-xl font-semibold mb-5" style={{ color: "var(--text)" }}>Models Compared</h2>
        <div className="space-y-4">
          {models.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="p-5 rounded-xl border"
              style={{
                background: "var(--bg-card)",
                borderColor: m.best ? "var(--accent)" : "var(--border)",
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>{m.name}</h3>
                  {m.best && (
                    <span className="text-xs px-2 py-0.5 rounded" style={{ background: "var(--accent-dim)", color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}>
                      Best
                    </span>
                  )}
                </div>
                <span className="text-sm font-mono font-semibold" style={{ color: m.best ? "var(--accent)" : "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
                  {m.result}
                </span>
              </div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Challenges */}
      <AnimatedSection delay={0.2} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>Why It&apos;s Hard</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {challenges.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="p-4 rounded-xl border"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-sm font-semibold mb-2" style={{ color: "var(--accent)" }}>{c.label}</p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{c.detail}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Postmortem */}
      <AnimatedSection delay={0.25} className="mb-12">
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--text)" }}>Honest Postmortem</h2>
        <div
          className="p-6 rounded-xl border"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            <p>
              The project did not reach the performance level I originally hoped for. 0.365 Macro-F1 on 5 classes is above random (0.2),
              but well below the 0.5–0.6 range that operational systems achieve.
            </p>
            <p>
              The main bottleneck was not the model choice — LightGBM already dominated the deep learning approaches,
              which is a well-known result in tabular forecasting. The bottleneck was feature engineering: better temporal
              aggregations of SHARP parameters, and physics-informed derived features (e.g., free magnetic energy proxies),
              would likely close most of the gap.
            </p>
            <p>
              What I would do with more time: implement SMOTE variants specifically designed for time-series imbalance,
              incorporate active-region history (not just current window), and experiment with ensemble calibration for the
              rare X-class.
            </p>
            <p style={{ color: "var(--text)", fontStyle: "italic" }}>
              Presenting this honestly is intentional. A project that teaches you the limits of an approach is as valuable
              as one that nails the benchmark — often more so.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </article>
  );
}
