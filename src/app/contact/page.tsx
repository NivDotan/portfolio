"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import AnimatedSection from "@/components/AnimatedSection";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <AnimatedSection>
        <p className="text-xs mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.1em" }}>
          CONTACT
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
          Let&apos;s talk.
        </h1>
        <p className="text-base mb-10" style={{ color: "var(--text-muted)" }}>
          Open to backend engineering, data engineering, and robotics/ML roles.
          Also happy to chat about autonomous systems, data pipelines, or anything else.
        </p>
      </AnimatedSection>

      {/* Social links */}
      <AnimatedSection delay={0.1} className="mb-10">
        <div className="flex flex-col gap-3">
          {[
            { icon: <Mail size={16} />, label: "nivdotan123@gmail.com", href: "mailto:nivdotan123@gmail.com" },
            { icon: <LinkedinIcon size={16} />, label: "linkedin.com/in/niv-dotan", href: "https://linkedin.com/in/niv-dotan" },
            { icon: <GithubIcon size={16} />, label: "github.com/NivDotan", href: "https://github.com/NivDotan" },
          ].map((s) => (
            <a
              key={s.href}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm transition-colors group"
              style={{ color: "var(--text-muted)" }}
            >
              <span style={{ color: "var(--accent)" }}>{s.icon}</span>
              <span className="group-hover:text-[var(--text)] transition-colors" style={{ fontFamily: "var(--font-geist-mono)" }}>
                {s.label}
              </span>
            </a>
          ))}
        </div>
      </AnimatedSection>

      <div className="border-t mb-10" style={{ borderColor: "var(--border)" }} />

      {/* Contact form */}
      <AnimatedSection delay={0.2}>
        <h2 className="text-lg font-semibold mb-6" style={{ color: "var(--text)" }}>Send a message</h2>

        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-xl border text-center"
            style={{ background: "var(--bg-card)", borderColor: "var(--accent)" }}
          >
            <p className="text-sm font-semibold mb-1" style={{ color: "var(--accent)" }}>Message sent.</p>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>I&apos;ll get back to you soon.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { id: "name", label: "Name", type: "text", placeholder: "Your name" },
              { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
            ].map((f) => (
              <div key={f.id}>
                <label className="block text-xs mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
                  {f.label}
                </label>
                <input
                  type={f.type}
                  required
                  placeholder={f.placeholder}
                  value={form[f.id as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-colors"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
            ))}

            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
                Message
              </label>
              <textarea
                required
                rows={5}
                placeholder="What's on your mind?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-colors resize-none"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            {status === "error" && (
              <p className="text-xs" style={{ color: "#ff4d4f" }}>
                Something went wrong. Email me directly at nivdotan123@gmail.com
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-opacity disabled:opacity-60"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              <Send size={15} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </AnimatedSection>
    </div>
  );
}
