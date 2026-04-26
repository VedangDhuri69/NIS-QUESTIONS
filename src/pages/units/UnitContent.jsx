/**
 * src/pages/units/UnitContent.jsx  —  Premium dark unit content wrapper
 *
 * Now uses native JSX children instead of dangerouslySetInnerHTML.
 * No window.tog hacks required — all interactivity handled in UnitPrimitives.
 */

import { useEffect } from "react";
import { Link } from "react-router-dom";
import units from "../../data/units.js";

const unitTheme = {
  indigo: {
    headerGrad:
      "linear-gradient(135deg, #0d0f1a 0%, #1e1b4b 60%, #312e81 100%)",
    orb1: "rgba(99,102,241,0.25)",
    orb2: "rgba(124,58,237,0.15)",
    badge: {
      bg: "rgba(99,102,241,0.18)",
      color: "#a5b4fc",
      border: "rgba(99,102,241,0.35)",
    },
    glow: "rgba(99,102,241,0.3)",
    accent: "#6366f1",
    iconBg: "linear-gradient(135deg,#4338ca,#6366f1)",
  },
  violet: {
    headerGrad:
      "linear-gradient(135deg, #0d0f1a 0%, #1e1035 60%, #2e1065 100%)",
    orb1: "rgba(139,92,246,0.22)",
    orb2: "rgba(124,58,237,0.15)",
    badge: {
      bg: "rgba(139,92,246,0.18)",
      color: "#c4b5fd",
      border: "rgba(139,92,246,0.35)",
    },
    glow: "rgba(139,92,246,0.3)",
    accent: "#8b5cf6",
    iconBg: "linear-gradient(135deg,#5b21b6,#8b5cf6)",
  },
  sky: {
    headerGrad:
      "linear-gradient(135deg, #0d0f1a 0%, #082f49 60%, #0c4a6e 100%)",
    orb1: "rgba(14,165,233,0.22)",
    orb2: "rgba(56,189,248,0.12)",
    badge: {
      bg: "rgba(14,165,233,0.18)",
      color: "#7dd3fc",
      border: "rgba(14,165,233,0.35)",
    },
    glow: "rgba(14,165,233,0.3)",
    accent: "#0ea5e9",
    iconBg: "linear-gradient(135deg,#0369a1,#38bdf8)",
  },
  teal: {
    headerGrad:
      "linear-gradient(135deg, #0d0f1a 0%, #042f2e 60%, #134e4a 100%)",
    orb1: "rgba(20,184,166,0.20)",
    orb2: "rgba(45,212,191,0.12)",
    badge: {
      bg: "rgba(20,184,166,0.18)",
      color: "#5eead4",
      border: "rgba(20,184,166,0.35)",
    },
    glow: "rgba(20,184,166,0.3)",
    accent: "#14b8a6",
    iconBg: "linear-gradient(135deg,#0f766e,#2dd4bf)",
  },
  amber: {
    headerGrad:
      "linear-gradient(135deg, #0d0f1a 0%, #1c1209 60%, #292006 100%)",
    orb1: "rgba(245,158,11,0.18)",
    orb2: "rgba(251,191,36,0.12)",
    badge: {
      bg: "rgba(245,158,11,0.15)",
      color: "#fde68a",
      border: "rgba(245,158,11,0.30)",
    },
    glow: "rgba(245,158,11,0.25)",
    accent: "#f59e0b",
    iconBg: "linear-gradient(135deg,#b45309,#fbbf24)",
  },
};

const unitIcons = ["🔐", "🔑", "🛡️", "🌐", "☁️"];

export default function UnitContent({ unitId, children }) {
  const unit = units.find((u) => u.id === unitId);
  const prevUnit = units.find((u) => u.id === unitId - 1) ?? null;
  const nextUnit = units.find((u) => u.id === unitId + 1) ?? null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [unitId]);

  if (!unit) return null;

  const theme = unitTheme[unit.color] ?? unitTheme.indigo;
  const icon = unitIcons[unitId - 1] ?? "📚";

  return (
    <main className="min-h-screen" style={{ background: "var(--body-bg, #0d0f1a)", color: "var(--body-color, #e2e8f0)", transition: "background 0.35s ease, color 0.35s ease" }}>
      {/* ── Unit Header ─────────────────────────────── */}
      <header
        className="relative overflow-hidden pt-28 pb-16 px-6"
        style={{ background: theme.headerGrad }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.4) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute pointer-events-none"
          aria-hidden="true"
          style={{
            top: "-10%",
            right: "5%",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${theme.orb1} 0%, transparent 70%)`,
            filter: "blur(50px)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          aria-hidden="true"
          style={{
            bottom: "-20%",
            left: "10%",
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${theme.orb2} 0%, transparent 70%)`,
            filter: "blur(40px)",
          }}
        />

        <div className="relative max-w-4xl mx-auto z-10">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm">
            <ol className="flex items-center gap-2">
              <li>
                <Link
                  to="/"
                  className="transition-colors duration-200 font-medium"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.9)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.45)")
                  }
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" style={{ color: "rgba(255,255,255,0.2)" }}>
                ›
              </li>
              <li
                className="font-semibold"
                style={{ color: "rgba(255,255,255,0.9)" }}
                aria-current="page"
              >
                Unit {unit.id}
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-4 mb-5">
            <div
              className="flex items-center justify-center w-14 h-14 rounded-2xl text-2xl shrink-0"
              style={{
                background: theme.iconBg,
                boxShadow: `0 8px 32px ${theme.glow}`,
              }}
            >
              {icon}
            </div>
            <span
              className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
              style={{
                background: theme.badge.bg,
                color: theme.badge.color,
                border: `1px solid ${theme.badge.border}`,
                boxShadow: `0 0 16px ${theme.glow}`,
              }}
            >
              Unit {unit.id} · NIS 22620
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5 leading-tight text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {unit.title}
          </h1>

          <p
            className="text-base sm:text-lg max-w-2xl leading-relaxed mb-7"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            {unit.contentSummary}
          </p>

          <ul
            className="flex flex-wrap gap-2"
            aria-label="Topics covered in this unit"
          >
            {unit.topics.map((topic) => (
              <li
                key={topic}
                className="text-sm px-3.5 py-1.5 rounded-full font-medium"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          aria-hidden="true"
          style={{
            background: "linear-gradient(to bottom, transparent, var(--body-bg, #0d0f1a))",
          }}
        />
      </header>

      {/* ── Native JSX Content ──────────────────── */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-10 z-10">
        {children}
      </div>

      {/* ── Prev / Next Navigation ──────────────── */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pb-14 z-10">
        <div
          className="h-px mb-8"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)",
          }}
        />

        <nav
          aria-label="Unit navigation"
          className="flex flex-col sm:flex-row justify-between gap-4"
        >
          {prevUnit ? (
            <Link
              to={`/unit/${prevUnit.id}`}
              className="flex-1 flex items-center gap-4 p-5 rounded-2xl group transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                e.currentTarget.style.borderColor = `${theme.accent}60`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
              }}
            >
              <span
                className="text-xl transition-transform duration-200 group-hover:-translate-x-1"
                style={{ color: theme.accent }}
                aria-hidden="true"
              >
                ←
              </span>
              <span className="flex flex-col min-w-0">
                <span
                  className="text-xs uppercase tracking-wider font-semibold mb-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Previous
                </span>
                <span
                  className="font-bold truncate text-sm"
                  style={{ color: "var(--text-bright)" }}
                >
                  {prevUnit.title}
                </span>
              </span>
            </Link>
          ) : (
            <div className="flex-1" aria-hidden="true" />
          )}

          {nextUnit ? (
            <Link
              to={`/unit/${nextUnit.id}`}
              className="flex-1 flex items-center justify-end gap-4 p-5 rounded-2xl group transition-all duration-300 text-right"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                e.currentTarget.style.borderColor = `${theme.accent}60`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
              }}
            >
              <span className="flex flex-col min-w-0 items-end">
                <span
                  className="text-xs uppercase tracking-wider font-semibold mb-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Next
                </span>
                <span
                  className="font-bold truncate text-sm"
                  style={{ color: "var(--text-bright)" }}
                >
                  {nextUnit.title}
                </span>
              </span>
              <span
                className="text-xl transition-transform duration-200 group-hover:translate-x-1"
                style={{ color: theme.accent }}
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          ) : (
            <div className="flex-1" aria-hidden="true" />
          )}
        </nav>
      </div>

      {/* ── Footer ──────────────────────────────── */}
      <footer
        className="border-t py-8 text-center"
        style={{
          borderColor: "var(--divider, rgba(255,255,255,0.06))",
          background: "var(--card-bg, rgba(255,255,255,0.01))",
        }}
      >
        <div className="text-xs" style={{ color: "var(--text-muted)" }}>
          NIS Units · Network &amp; Information Security · MSBTE K-Scheme &copy;{" "}
          {new Date().getFullYear()}
        </div>
      </footer>
    </main>
  );
}

/**
 * Extracts the <style> block and <body> content from a full HTML string.
 * Strips the outer HTML/head/body wrapper so React controls the document.
 */
function extractBody(html) {
  const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/i);
  const styleBlock = styleMatch ? `<style>${styleMatch[1]}</style>` : "";
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : html;
  return styleBlock + bodyContent;
}
