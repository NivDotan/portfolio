"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const annotations = [
  {
    key: "wrist-cam",
    label: "Wrist Camera",
    sub: "Eye-in-hand · moves with arm",
    color: "#00d97e",
    dot: { top: "18%", left: "52%" },
    card: { top: "4%", left: "68%" },
    lineEnd: { top: "20%", left: "67%" },
  },
  {
    key: "tof",
    label: "VL53L1X",
    sub: "Laser ToF · ±1mm distance",
    color: "#febc2e",
    dot: { top: "25%", left: "56%" },
    card: { top: "27%", left: "68%" },
    lineEnd: { top: "27%", left: "67%" },
  },
  {
    key: "gripper",
    label: "Gripper",
    sub: "End effector",
    color: "#888",
    dot: { top: "10%", left: "49%" },
    card: { top: "2%", left: "4%" },
    lineEnd: { top: "10%", left: "14%" },
  },
  {
    key: "joints",
    label: "6 Servo Joints",
    sub: "Feetech STS3215 · 200Hz PID",
    color: "#4a9eff",
    dot: { top: "55%", left: "44%" },
    card: { top: "52%", left: "4%" },
    lineEnd: { top: "55%", left: "14%" },
  },
  {
    key: "base",
    label: "Base",
    sub: "SO101 · 6-DOF open-source",
    color: "#aaa",
    dot: { top: "84%", left: "42%" },
    card: { top: "82%", left: "4%" },
    lineEnd: { top: "84%", left: "14%" },
  },
];

const components = [
  {
    key: "base-cam",
    icon: "📷",
    name: "Base Camera",
    role: "Scene overview",
    desc: "A stationary wide-angle camera mounted next to the arm. Sees the full workspace and detects where objects are before the arm moves.",
    color: "#4a9eff",
  },
  {
    key: "wrist-cam",
    icon: "🎥",
    name: "Wrist Camera",
    role: "Eye-in-hand",
    desc: "A small camera mounted on the arm's wrist — it moves with the arm. Used for close-up, precise alignment just before grasping.",
    color: "#00d97e",
  },
  {
    key: "tof",
    icon: "📡",
    name: "VL53L1X",
    role: "Laser distance",
    desc: "A postage-stamp-sized sensor that fires an invisible laser and measures the exact distance to whatever is in front — accurate to ±1mm. Tells the arm when it's close enough to close the gripper.",
    color: "#febc2e",
  },
  {
    key: "arm",
    icon: "🦾",
    name: "SO101 — 6-DOF Arm",
    role: "6 servo joints",
    desc: "An open-source robotic arm with 6 independently rotating joints — like a human shoulder, elbow, and wrist. Each joint runs a servo motor commanded 200 times per second via a dedicated C++ control daemon.",
    color: "#4a9eff",
  },
];

export default function SO101Diagram() {
  return (
    <div className="w-full">
      {/* Annotated image */}
      <div
        className="relative rounded-2xl border overflow-hidden mb-8"
        style={{ background: "#0a0a0a", borderColor: "var(--border)" }}
      >
        {/* Dark overlay gradient on right side for annotation readability */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, rgba(10,10,10,0.55) 0%, transparent 30%, transparent 60%, rgba(10,10,10,0.72) 100%)",
          }}
        />

        {/* Arm photo */}
        <div className="relative" style={{ paddingTop: "62%" }}>
          <Image
            src="https://github.com/TheRobotStudio/SO-ARM100/raw/main/media/SO101_Follower.webp"
            alt="SO101 robotic arm"
            fill
            className="object-contain object-center"
            sizes="(max-width: 768px) 100vw, 800px"
            unoptimized
          />
        </div>

        {/* Annotation dots + lines + labels */}
        {annotations.map((a) => (
          <div key={a.key} className="absolute inset-0 z-20 pointer-events-none">
            {/* Dot on arm */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
              className="absolute w-3 h-3 rounded-full border-2"
              style={{
                top: a.dot.top,
                left: a.dot.left,
                background: a.color,
                borderColor: "#000",
                transform: "translate(-50%, -50%)",
                boxShadow: `0 0 10px ${a.color}88`,
              }}
            />
            {/* Connector line — horizontal dash from dot to card edge */}
            <div
              className="absolute"
              style={{
                top: a.dot.top,
                left: a.card.left.includes("68") ? a.dot.left : a.lineEnd.left,
                width: a.card.left.includes("68")
                  ? `calc(${a.lineEnd.left} - ${a.dot.left})`
                  : `calc(${a.dot.left} - ${a.lineEnd.left})`,
                height: "1px",
                background: `${a.color}55`,
                transform: "translateY(-50%)",
              }}
            />
            {/* Label card */}
            <motion.div
              initial={{ opacity: 0, x: a.card.left.includes("68") ? 8 : -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute"
              style={{ top: a.card.top, left: a.card.left }}
            >
              <div
                className="px-2.5 py-1.5 rounded-lg text-xs"
                style={{
                  background: "rgba(10,10,10,0.88)",
                  border: `1px solid ${a.color}55`,
                  backdropFilter: "blur(4px)",
                  minWidth: "120px",
                }}
              >
                <p className="font-semibold" style={{ color: a.color, fontFamily: "var(--font-geist-mono)", fontSize: "11px" }}>
                  {a.label}
                </p>
                <p style={{ color: "#666", fontSize: "10px" }}>{a.sub}</p>
              </div>
            </motion.div>
          </div>
        ))}

        {/* Base camera note — bottom left */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-4 right-4 z-20 px-3 py-2 rounded-lg text-xs"
          style={{
            background: "rgba(10,10,10,0.88)",
            border: "1px solid #4a9eff44",
            backdropFilter: "blur(4px)",
          }}
        >
          <p className="font-semibold mb-0.5" style={{ color: "#4a9eff", fontFamily: "var(--font-geist-mono)", fontSize: "11px" }}>
            + Base Camera
          </p>
          <p style={{ color: "#555", fontSize: "10px" }}>Mounted separately · full-scene view</p>
        </motion.div>
      </div>

      {/* Component explanation cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {components.map((c, i) => (
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="flex gap-4 p-4 rounded-xl border"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
          >
            <div
              className="text-xl w-9 h-9 flex items-center justify-center rounded-lg shrink-0"
              style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}
            >
              {c.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{c.name}</p>
                <span
                  className="text-xs px-1.5 py-0.5 rounded"
                  style={{ background: `${c.color}18`, color: c.color, fontFamily: "var(--font-geist-mono)" }}
                >
                  {c.role}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{c.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
