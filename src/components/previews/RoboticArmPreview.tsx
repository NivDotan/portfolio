"use client";
import { motion } from "framer-motion";

const stages = [
  { id: "01", name: "Perception", status: "done", latency: "33ms" },
  { id: "02", name: "Segmentation", status: "done", latency: "120ms" },
  { id: "03", name: "Grasp Proposal", status: "done", latency: "18ms" },
  { id: "04", name: "Trajectory Plan", status: "active", latency: "0.8ms" },
  { id: "05", name: "Motor Exec", status: "pending", latency: "—" },
  { id: "06", name: "Contact Valid.", status: "pending", latency: "—" },
  { id: "07", name: "Recovery", status: "idle", latency: "—" },
];

const statusColor: Record<string, string> = {
  done: "#00d97e",
  active: "#febc2e",
  pending: "#30363d",
  idle: "#1f2937",
};

const statusText: Record<string, string> = {
  done: "#00d97e",
  active: "#febc2e",
  pending: "#484f58",
  idle: "#30363d",
};

export default function RoboticArmPreview() {
  return (
    <div
      className="w-full h-full p-4 overflow-hidden"
      style={{ background: "#0d1117", fontFamily: "var(--font-geist-mono)", fontSize: "11px" }}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between mb-3">
        <span style={{ color: "#8b949e", fontSize: "9px", letterSpacing: "0.1em" }}>AUTONOMY PIPELINE — LIVE</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00d97e", boxShadow: "0 0 6px #00d97e" }} />
          <span style={{ color: "#00d97e", fontSize: "9px" }}>RUNNING</span>
        </div>
      </div>

      {/* Pipeline stages */}
      <div className="space-y-1.5 mb-3">
        {stages.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-3 rounded px-3 py-1.5"
            style={{
              background: s.status === "active" ? "rgba(254,188,46,0.06)" : s.status === "done" ? "rgba(0,217,126,0.04)" : "#161b22",
              border: `1px solid ${s.status === "active" ? "#febc2e44" : "#21262d"}`,
            }}
          >
            <span style={{ color: "#484f58", width: "16px" }}>{s.id}</span>
            <div
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: statusColor[s.status] }}
            />
            <span style={{ color: statusText[s.status], flex: 1 }}>{s.name}</span>
            {s.latency !== "—" && (
              <span style={{ color: "#484f58", fontSize: "9px" }}>{s.latency}</span>
            )}
            {s.status === "active" && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                style={{ color: "#febc2e", fontSize: "9px" }}
              >
                ●
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      {/* Motor telemetry */}
      <div
        className="rounded-lg p-2.5"
        style={{ background: "#161b22", border: "1px solid #21262d" }}
      >
        <div style={{ color: "#8b949e", marginBottom: "8px", fontSize: "9px" }}>MOTOR TELEMETRY — 200Hz</div>
        <div className="grid grid-cols-6 gap-1">
          {["J1", "J2", "J3", "J4", "J5", "J6"].map((j, i) => {
            const vals = [42, 78, 31, 65, 88, 19];
            return (
              <div key={j} className="text-center">
                <div style={{ color: "#484f58", fontSize: "8px", marginBottom: "3px" }}>{j}</div>
                <div
                  className="rounded-sm mx-auto"
                  style={{
                    width: "100%",
                    height: "24px",
                    background: `linear-gradient(to top, #1f6feb ${vals[i]}%, #161b22 ${vals[i]}%)`,
                    border: "1px solid #21262d",
                  }}
                />
                <div style={{ color: "#00d97e", fontSize: "8px", marginTop: "2px" }}>{vals[i]}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
