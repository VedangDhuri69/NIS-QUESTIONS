/**
 * src/components/unit/UnitPrimitives.jsx
 *
 * Reusable primitive components for rendering native JSX unit content.
 * All colors use CSS variables so every theme (dark / light / ocean / forest)
 * is applied automatically — no hardcoded hex values here.
 */

import { useState } from "react";

/* ── Section label (e.g. "Part A — Repeated questions") ─────── */
export function SectionLabel({ children }) {
  return (
    <div
      className="text-xs font-bold uppercase tracking-widest mt-10 mb-3"
      style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}
    >
      {children}
    </div>
  );
}

/* ── Question card with toggle ───────────────────────────────── */
export function QuestionCard({ id, badge, badgeVariant = "rep", marks, marksVariant = "m4", title, children }) {
  const [open, setOpen] = useState(false);

  const badgeStyle =
    badgeVariant === "rep"
      ? { background: "rgba(16,185,129,0.15)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.3)" }
      : { background: "rgba(245,158,11,0.15)", color: "#fcd34d", border: "1px solid rgba(245,158,11,0.3)" };

  const marksStyle =
    marksVariant === "m2"
      ? { background: "rgba(59,130,246,0.15)", color: "#93c5fd" }
      : marksVariant === "m4"
      ? { background: "rgba(139,92,246,0.15)", color: "#c4b5fd" }
      : { background: "rgba(239,68,68,0.15)", color: "#fca5a5" };

  return (
    <div
      className="rounded-2xl mb-3 overflow-hidden transition-all duration-300"
      style={{
        background: "var(--card-bg)",
        border: `1px solid ${open ? "var(--card-border-open, rgba(255,255,255,0.14))" : "var(--card-border)"}`,
      }}
    >
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer select-none flex-wrap"
        style={{ background: "transparent" }}
        aria-expanded={open}
        aria-controls={`qbody-${id}`}
      >
        <span
          className="text-xs font-bold px-2.5 py-1 rounded-full shrink-0"
          style={badgeStyle}
        >
          {badge}
        </span>
        <span className="text-sm font-semibold flex-1 leading-snug" style={{ color: "var(--text-bright)" }}>
          {title}
        </span>
        {marks && (
          <span className="text-xs font-medium px-2.5 py-1 rounded-full shrink-0" style={marksStyle}>
            {marks}
          </span>
        )}
        <span
          className="text-base shrink-0 transition-transform duration-300 font-bold"
          style={{
            color: "var(--text-muted)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>

      {/* Body */}
      {open && (
        <div
          id={`qbody-${id}`}
          className="px-4 pb-4 border-t"
          style={{ borderColor: "var(--divider, rgba(255,255,255,0.06))" }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/* ── Sub-label inside a card ────────────────────────────────── */
export function Label({ children }) {
  return (
    <div
      className="text-xs font-bold uppercase tracking-wider mt-4 mb-2"
      style={{ color: "var(--text-muted)" }}
    >
      {children}
    </div>
  );
}

/* ── Body text paragraph ─────────────────────────────────────── */
export function BodyText({ children, className = "" }) {
  return (
    <p className={`text-sm leading-relaxed ${className}`} style={{ color: "var(--text-secondary)" }}>
      {children}
    </p>
  );
}

/* ── 2- or 3-column info grid ────────────────────────────────── */
export function Grid({ cols = 2, children, className = "" }) {
  const colClass = cols === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2";
  return (
    <div className={`grid ${colClass} gap-2 mt-2 ${className}`}>
      {children}
    </div>
  );
}

/* ── Card cell inside a grid ─────────────────────────────────── */
export function Card({ title, children }) {
  return (
    <div
      className="rounded-xl p-3 text-xs leading-relaxed"
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--card-border)",
        color: "var(--text-secondary)",
      }}
    >
      {title && (
        <strong className="block mb-1 text-xs font-semibold" style={{ color: "var(--text-bright)" }}>
          {title}
        </strong>
      )}
      {children}
    </div>
  );
}

/* ── Numbered step row ───────────────────────────────────────── */
export function Step({ n, children }) {
  return (
    <div className="flex gap-3 mb-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
      <div
        className="flex items-center justify-center shrink-0 rounded-full text-xs font-bold mt-0.5"
        style={{
          width: 20,
          height: 20,
          background: "var(--step-bg, rgba(255,255,255,0.06))",
          color: "var(--text-muted)",
        }}
      >
        {n}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

/* ── Bullet point row ────────────────────────────────────────── */
export function Bullet({ children }) {
  return (
    <div className="flex gap-2 mb-1.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
      <div
        className="shrink-0 rounded-full mt-2"
        style={{ width: 5, height: 5, background: "var(--text-muted)" }}
      />
      <div>{children}</div>
    </div>
  );
}

/* ── Horizontal rule ─────────────────────────────────────────── */
export function Hr() {
  return <hr className="my-3" style={{ border: "none", borderTop: "1px solid var(--divider, rgba(255,255,255,0.06))" }} />;
}

/* ── Monospace code block ────────────────────────────────────── */
export function Mono({ children }) {
  return (
    <pre
      className="text-xs rounded-xl p-3 mt-2 overflow-x-auto leading-relaxed whitespace-pre-wrap"
      style={{
        background: "var(--code-bg, rgba(0,0,0,0.35))",
        border: "1px solid var(--card-border)",
        color: "var(--code-text, #7dd3fc)",
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      }}
    >
      {children}
    </pre>
  );
}

/* ── Blue note / info box ────────────────────────────────────── */
export function Note({ children }) {
  return (
    <div
      className="text-xs mt-3 px-3 py-2.5 rounded-r-xl leading-relaxed"
      style={{
        background: "var(--note-bg, rgba(59,130,246,0.08))",
        borderLeft: "3px solid var(--note-border, rgba(59,130,246,0.5))",
        color: "var(--note-text, #93c5fd)",
      }}
    >
      {children}
    </div>
  );
}

/* ── Data table ──────────────────────────────────────────────── */
export function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto mt-2 rounded-xl" style={{ border: "1px solid var(--card-border)" }}>
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-3 py-2 text-left font-semibold"
                style={{
                  background: "var(--th-bg, rgba(255,255,255,0.05))",
                  color: "var(--text-muted)",
                  borderBottom: "1px solid var(--card-border)",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-3 py-2 align-top leading-relaxed"
                  style={{
                    color: "var(--text-secondary)",
                    borderBottom:
                      i < rows.length - 1 ? "1px solid var(--divider, rgba(255,255,255,0.04))" : "none",
                    borderRight:
                      j < row.length - 1 ? "1px solid var(--divider, rgba(255,255,255,0.04))" : "none",
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Inline code span ────────────────────────────────────────── */
export function Code({ children }) {
  return (
    <code
      className="text-xs px-1.5 py-0.5 rounded"
      style={{ background: "var(--code-bg, rgba(255,255,255,0.07))", color: "var(--code-text, #7dd3fc)" }}
    >
      {children}
    </code>
  );
}

/* ── Flow diagram (boxes connected by arrows) ────────────────── */
export function Flow({ steps }) {
  return (
    <div className="flex flex-wrap items-center gap-1 mt-3">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-1">
          <div
            className="px-3 py-2 rounded-xl text-xs text-center font-medium"
            style={{
              background: step.bg || "var(--card-bg)",
              border: "1px solid var(--card-border)",
              color: "var(--text-bright)",
              minWidth: 80,
            }}
          >
            {step.label}
          </div>
          {i < steps.length - 1 && (
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>→</span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── DMZ zone diagram ────────────────────────────────────────── */
export function DmzDiagram({ zones }) {
  return (
    <div className="flex flex-wrap items-center gap-1 my-3">
      {zones.map((zone, i) => (
        <div key={i} className="flex items-center gap-1">
          <div
            className="px-3 py-2 rounded-xl text-xs text-center"
            style={{
              background: zone.bg || "var(--card-bg)",
              border: `1px solid ${zone.border || "var(--card-border)"}`,
              color: zone.color || "var(--text-bright)",
              minWidth: 90,
            }}
          >
            {zone.label.split("\n").map((line, li) => (
              <div key={li}>{line}</div>
            ))}
          </div>
          {i < zones.length - 1 && (
            <span className="text-base" style={{ color: "var(--text-muted)" }}>→</span>
          )}
        </div>
      ))}
    </div>
  );
}
