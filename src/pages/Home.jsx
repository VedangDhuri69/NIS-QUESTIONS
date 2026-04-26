/**
 * src/pages/Home.jsx  —  Premium dark landing page
 *
 * Design Spells applied:
 * - Animated mesh gradient hero background with floating orbs
 * - Staggered card entry animation with CSS keyframes
 * - Shine sweep micro-interaction on unit cards
 * - Gradient border on hover with glow pulse
 * - Stats bar with animated numbers
 * - Premium glass cards with per-unit color accents
 */

import { Link } from "react-router-dom";
import units from "../data/units.js";

// Per-unit color palette for the dark theme
const unitTheme = {
  indigo: {
    grad: "linear-gradient(135deg, #4338ca, #6366f1)",
    glow: "rgba(99,102,241,0.35)",
    badge: {
      bg: "rgba(99,102,241,0.12)",
      color: "#a5b4fc",
      border: "rgba(99,102,241,0.25)",
    },
    tag: { bg: "rgba(99,102,241,0.08)", color: "#818cf8" },
    accent: "#6366f1",
    barBg: "linear-gradient(90deg,#4338ca,#818cf8)",
  },
  violet: {
    grad: "linear-gradient(135deg, #5b21b6, #8b5cf6)",
    glow: "rgba(139,92,246,0.35)",
    badge: {
      bg: "rgba(139,92,246,0.12)",
      color: "#c4b5fd",
      border: "rgba(139,92,246,0.25)",
    },
    tag: { bg: "rgba(139,92,246,0.08)", color: "#a78bfa" },
    accent: "#8b5cf6",
    barBg: "linear-gradient(90deg,#5b21b6,#c4b5fd)",
  },
  sky: {
    grad: "linear-gradient(135deg, #0369a1, #38bdf8)",
    glow: "rgba(56,189,248,0.30)",
    badge: {
      bg: "rgba(14,165,233,0.12)",
      color: "#7dd3fc",
      border: "rgba(14,165,233,0.25)",
    },
    tag: { bg: "rgba(14,165,233,0.08)", color: "#38bdf8" },
    accent: "#0ea5e9",
    barBg: "linear-gradient(90deg,#0369a1,#7dd3fc)",
  },
  teal: {
    grad: "linear-gradient(135deg, #0f766e, #2dd4bf)",
    glow: "rgba(45,212,191,0.30)",
    badge: {
      bg: "rgba(20,184,166,0.12)",
      color: "#5eead4",
      border: "rgba(20,184,166,0.25)",
    },
    tag: { bg: "rgba(20,184,166,0.08)", color: "#2dd4bf" },
    accent: "#14b8a6",
    barBg: "linear-gradient(90deg,#0f766e,#5eead4)",
  },
  amber: {
    grad: "linear-gradient(135deg, #b45309, #fbbf24)",
    glow: "rgba(251,191,36,0.30)",
    badge: {
      bg: "rgba(245,158,11,0.12)",
      color: "#fde68a",
      border: "rgba(245,158,11,0.25)",
    },
    tag: { bg: "rgba(245,158,11,0.08)", color: "#fbbf24" },
    accent: "#f59e0b",
    barBg: "linear-gradient(90deg,#b45309,#fde68a)",
  },
};

// Unit emojis
const unitIcons = ["🔐", "🔑", "🛡️", "🌐", "☁️"];

// Stats for the hero section
const stats = [
  { value: "5", label: "Units" },
  { value: "75+", label: "Questions" },
  { value: "MSBTE", label: "K-Scheme" },
  { value: "316317", label: "Course Code" },
];

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "var(--body-bg, #0d0f1a)", color: "var(--body-color, #e2e8f0)", transition: "background 0.35s ease, color 0.35s ease" }}>
      {/* ── Hero Section ───────────────────────────────────────── */}
      <section
        className="hero-bg relative overflow-hidden pt-32 pb-24 px-6"
        style={{
          background:
            "linear-gradient(135deg, #0d0f1a 0%, #111827 40%, #1e1b4b 100%)",
        }}
      >
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />

        {/* Floating orb 1 */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "10%",
            left: "5%",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
            filter: "blur(40px)",
            animation: "heroGlow 10s ease-in-out infinite alternate",
          }}
          aria-hidden="true"
        />

        {/* Floating orb 2 */}
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "-5%",
            right: "8%",
            width: 320,
            height: 320,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
            filter: "blur(50px)",
            animation: "heroGlow 14s ease-in-out infinite alternate-reverse",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          {/* Eyebrow pill */}
          <span
            className="float-badge inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8"
            style={{
              background: "rgba(245,158,11,0.12)",
              color: "#fbbf24",
              border: "1px solid rgba(245,158,11,0.3)",
              boxShadow: "0 0 20px rgba(245,158,11,0.15)",
            }}
          >
            <span>✦</span>
            NIS · Network &amp; Information Security · 316317
            <span>✦</span>
          </span>

          {/* Main heading */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span className="text-white">Your Complete</span>
            <br />
            <span className="gradient-text">NIS Solutions</span>
            <br />
            <span className="text-white">Hub.</span>
          </h1>

          <p
            className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
            style={{ color: "#94a3b8" }}
          >
            Structured, exam-ready solutions for all five units of MSBTE&apos;s
            K-Scheme diploma course — with worked examples, concepts, and
            practice questions.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <Link
              to="/unit/1"
              className="btn-glow inline-flex items-center gap-2 text-base font-bold px-7 py-3.5 rounded-xl"
            >
              Start with Unit 1<span aria-hidden="true">→</span>
            </Link>

            <a
              href="#units"
              className="inline-flex items-center gap-2 text-base font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#e2e8f0",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.09)";
                e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
              }}
            >
              Browse all units
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* Stats row */}
          <div
            className="inline-grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center py-4 px-6"
                style={{ background: "var(--body-bg, rgba(13,15,26,0.6))" }}
              >
                <span
                  className="text-2xl font-black"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: "linear-gradient(135deg, #818cf8, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {value}
                </span>
                <span
                  className="text-xs font-medium mt-0.5"
                  style={{ color: "#64748b" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider gradient ─────────────────────────────────── */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent)",
        }}
        aria-hidden="true"
      />

      {/* ── Unit Cards Grid ───────────────────────────────────── */}
      <section
        id="units"
        className="relative max-w-6xl mx-auto px-6 py-20 z-10"
      >
        {/* Section heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[3px] mb-3"
              style={{ color: "#4f46e5" }}
            >
              Course Content
            </p>
            <h2
              className="text-3xl sm:text-4xl font-black tracking-tight"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: "var(--text-bright, #e2e8f0)",
              }}
            >
              Five Units.{" "}
              <span className="gradient-text">Complete Coverage.</span>
            </h2>
          </div>

          <p
            className="text-sm max-w-xs text-right"
            style={{ color: "var(--text-muted, #64748b)" }}
          >
            Click any card to explore solutions, key concepts, and practice
            questions.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((unit, i) => {
            const theme = unitTheme[unit.color] ?? unitTheme.indigo;
            const icon = unitIcons[i] ?? "📚";

            return (
              <Link
                key={unit.id}
                to={`/unit/${unit.id}`}
                className="glass-card shine gradient-border card-enter flex flex-col gap-4 p-6 group"
                style={{ opacity: 0 }} // starts hidden; animation fills it in
              >
                {/* Icon + badge row */}
                <div className="flex items-start justify-between">
                  <div
                    className="flex items-center justify-center w-11 h-11 rounded-xl text-xl shrink-0"
                    style={{
                      background: theme.grad,
                      boxShadow: `0 4px 20px ${theme.glow}`,
                    }}
                  >
                    {icon}
                  </div>

                  <span
                    className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full self-start"
                    style={{
                      background: theme.badge.bg,
                      color: theme.badge.color,
                      border: `1px solid ${theme.badge.border}`,
                    }}
                  >
                    Unit {unit.id}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-bold text-base leading-snug transition-colors duration-200"
                  style={{
                    color: "#e2e8f0",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {unit.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "#64748b" }}
                >
                  {unit.description}
                </p>

                {/* Topic tags */}
                <ul
                  className="flex flex-wrap gap-1.5"
                  aria-label="Topics covered"
                >
                  {unit.topics.map((topic) => (
                    <li
                      key={topic}
                      className="text-xs px-2.5 py-1 rounded-full"
                      style={{
                        background: theme.tag.bg,
                        color: theme.tag.color,
                      }}
                    >
                      {topic}
                    </li>
                  ))}
                </ul>

                {/* Bottom row: CTA + hover progress bar */}
                <div className="pt-1">
                  {/* Hover progress bar — expands on card hover */}
                  <div className="progress-bar mb-3">
                    <div
                      className="progress-fill"
                      style={{ background: theme.barBg }}
                    />
                  </div>

                  <span
                    className="text-sm font-semibold flex items-center gap-1.5 transition-gap duration-200"
                    style={{ color: theme.accent }}
                  >
                    View solutions
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer
        className="border-t py-10 text-center"
        style={{
          borderColor: "rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.01)",
        }}
      >
        <div
          className="text-xs font-medium uppercase tracking-widest mb-2"
          style={{ color: "var(--text-muted, #334155)" }}
        >
          Network &amp; Information Security · 316317 · MSBTE K-Scheme
        </div>
        <div className="text-xs" style={{ color: "var(--text-muted, #1e293b)" }}>
          &copy; {new Date().getFullYear()} Vedang Dhuri. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
