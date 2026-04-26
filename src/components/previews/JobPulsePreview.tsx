export default function JobPulsePreview() {
  const bars = [72, 58, 85, 91, 67, 78, 95];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div
      className="w-full h-full p-4 overflow-hidden"
      style={{ background: "#0d1117", fontFamily: "var(--font-geist-mono)", fontSize: "11px" }}
    >
      {/* Top KPI row */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {[
          { label: "Companies", value: "623" },
          { label: "Jobs today", value: "1,847" },
          { label: "Classified", value: "1,831" },
          { label: "Emails sent", value: "214" },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-lg p-2.5"
            style={{ background: "#161b22", border: "1px solid #21262d" }}
          >
            <div style={{ color: "#8b949e", fontSize: "9px", marginBottom: "4px" }}>{k.label}</div>
            <div style={{ color: "#00d97e", fontSize: "16px", fontWeight: 700 }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div
        className="rounded-lg p-3 mb-3"
        style={{ background: "#161b22", border: "1px solid #21262d" }}
      >
        <div style={{ color: "#8b949e", marginBottom: "10px", fontSize: "9px" }}>JOBS SCRAPED — 7 DAY TREND</div>
        <div className="flex items-end gap-1.5" style={{ height: "60px" }}>
          {bars.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-sm"
                style={{
                  height: `${h}%`,
                  background: i === bars.length - 1 ? "#00d97e" : "#1f6feb",
                  opacity: i === bars.length - 1 ? 1 : 0.6,
                }}
              />
              <span style={{ color: "#484f58", fontSize: "8px" }}>{days[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent jobs table */}
      <div
        className="rounded-lg p-3"
        style={{ background: "#161b22", border: "1px solid #21262d" }}
      >
        <div style={{ color: "#8b949e", marginBottom: "8px", fontSize: "9px" }}>LATEST CLASSIFIED JOBS</div>
        {[
          { co: "Wix", role: "Backend Engineer", lvl: "Junior", stack: "Python" },
          { co: "Amdocs", role: "Data Engineer", lvl: "Junior", stack: "Spark" },
          { co: "Monday.com", role: "SWE", lvl: "Junior", stack: "TypeScript" },
        ].map((j) => (
          <div
            key={j.co}
            className="flex items-center justify-between py-1.5"
            style={{ borderBottom: "1px solid #21262d" }}
          >
            <span style={{ color: "#c9d1d9" }}>{j.co}</span>
            <span style={{ color: "#8b949e" }}>{j.role}</span>
            <span
              className="px-1.5 py-0.5 rounded"
              style={{ background: "rgba(0,217,126,0.12)", color: "#00d97e", fontSize: "8px" }}
            >
              {j.lvl}
            </span>
            <span style={{ color: "#484f58" }}>{j.stack}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
