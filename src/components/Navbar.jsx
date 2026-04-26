/**
 * src/components/Navbar.jsx  —  Premium glassmorphism navbar
 *
 * Design Spells applied:
 * - Frosted glass with animated border shimmer
 * - Magnetic-feel active pill with amber glow
 * - Logo letter-spacing animation on hover
 * - Smooth underline progress indicator on active link
 */

import { NavLink, Link } from "react-router-dom";

const UNIT_IDS = [1, 2, 3, 4, 5];

const UNIT_COLORS = {
  1: "rgba(99,102,241,0.8)",   // indigo
  2: "rgba(124,58,237,0.8)",   // violet
  3: "rgba(14,165,233,0.8)",   // sky
  4: "rgba(20,184,166,0.8)",   // teal
  5: "rgba(245,158,11,0.8)",   // amber
};

function unitLinkClass({ isActive }, id) {
  if (isActive) {
    return [
      "relative px-4 py-1.5 rounded-full text-sm font-semibold",
      "nav-pill-active",
      "transition-all duration-300",
      "focus:outline-none focus:ring-2 focus:ring-amber-400/60",
    ].join(" ");
  }
  return [
    "relative px-4 py-1.5 rounded-full text-sm font-medium",
    "text-slate-400 hover:text-white",
    "hover:bg-white/[0.06]",
    "transition-all duration-200",
    "focus:outline-none focus:ring-2 focus:ring-white/20",
  ].join(" ");
}

export default function Navbar() {
  return (
    <header
      style={{
        background: "rgba(13, 15, 26, 0.75)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 4px 32px rgba(0,0,0,0.4)",
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <nav
        className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        {/* ── Logo ── */}
        <Link
          to="/"
          className="group flex items-center gap-2 shrink-0"
          style={{ textDecoration: "none" }}
        >
          {/* Shield icon */}
          <span
            className="flex items-center justify-center w-8 h-8 rounded-lg text-base"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              boxShadow: "0 0 16px rgba(99,102,241,0.4)",
            }}
          >
            🛡️
          </span>

          <span
            className="font-bold text-lg tracking-tight transition-all duration-300 group-hover:tracking-wide"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #818cf8, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              NIS
            </span>
            <span className="text-white"> Units</span>
          </span>
        </Link>

        {/* ── Unit links ── */}
        <ul className="flex flex-wrap gap-1 items-center justify-end" role="list">
          {UNIT_IDS.map((id) => (
            <li key={id}>
              <NavLink
                to={`/unit/${id}`}
                className={(state) => unitLinkClass(state, id)}
              >
                Unit {id}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
