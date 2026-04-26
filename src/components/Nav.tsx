"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: "rgba(10,10,10,0.85)",
        backdropFilter: "blur(12px)",
        borderColor: "var(--border)",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-wide"
          style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
        >
          nd<span style={{ color: "var(--text-muted)" }}>.dev</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm transition-colors"
                style={{
                  color: pathname === l.href ? "var(--accent)" : "var(--text-muted)",
                  fontFamily: "var(--font-geist-mono)",
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ color: "var(--text-muted)" }}
        >
          <span className="block w-5 h-0.5 mb-1 transition-all" style={{ background: open ? "var(--accent)" : "var(--text-muted)" }} />
          <span className="block w-5 h-0.5 mb-1" style={{ background: "var(--text-muted)" }} />
          <span className="block w-5 h-0.5" style={{ background: "var(--text-muted)" }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t px-6 py-4 flex flex-col gap-4" style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm"
              style={{
                color: pathname === l.href ? "var(--accent)" : "var(--text-muted)",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
