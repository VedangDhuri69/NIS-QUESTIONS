/**
 * src/pages/UnitPage.jsx
 *
 * Dynamic unit content page (routes: /unit/1 through /unit/5).
 *
 * Reads the :unitId URL parameter via useParams() and looks up
 * the matching unit from the units data array.
 *
 * Sections displayed:
 * 1. Unit header — title, content summary, and topic badges.
 * 2. Introduction — placeholder for introductory text.
 * 3. Key Concepts — placeholder for core concept descriptions.
 * 4. Solutions / Exercises — ← CONTENT INJECTION POINT →
 * 5. Summary — placeholder closing section.
 * 6. Bottom navigation — Previous / Next unit buttons.
 *
 * Gracefully shows a "Unit not found" message for invalid unit IDs.
 */

import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import units from "../data/units.js";

// ── Color maps ────────────────────────────────────────────────────────────────
const headerBgMap = {
  indigo: "from-indigo-900 to-indigo-700",
  violet: "from-violet-900 to-violet-700",
  sky:    "from-sky-900 to-sky-700",
  teal:   "from-teal-900 to-teal-700",
  amber:  "from-amber-800 to-amber-600",
};

const badgeBgMap = {
  indigo: "bg-indigo-700 text-indigo-100",
  violet: "bg-violet-700 text-violet-100",
  sky:    "bg-sky-700 text-sky-100",
  teal:   "bg-teal-700 text-teal-100",
  amber:  "bg-amber-700 text-amber-100",
};

const accentMap = {
  indigo: "text-indigo-600 border-indigo-200",
  violet: "text-violet-600 border-violet-200",
  sky:    "text-sky-600 border-sky-200",
  teal:   "text-teal-600 border-teal-200",
  amber:  "text-amber-600 border-amber-200",
};

// ── PlaceholderSection sub-component ─────────────────────────────────────────
/**
 * A styled placeholder content section with a gentle dashed border.
 * Replace the children prop with real content when injecting HTML.
 */
function PlaceholderSection({ icon, title, children, id }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8"
    >
      <h2
        id={`${id}-heading`}
        className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4"
      >
        <span aria-hidden="true">{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function UnitPage() {
  const { unitId } = useParams();
  const navigate = useNavigate();
  const id = parseInt(unitId, 10);

  // Look up unit data
  const unit = units.find((u) => u.id === id);

  // Determine adjacent units for Previous / Next navigation
  const prevUnit = units.find((u) => u.id === id - 1) ?? null;
  const nextUnit = units.find((u) => u.id === id + 1) ?? null;

  // Scroll to top when the unit changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [unitId]);

  // ── Not found state ──────────────────────────────────────────────────────
  if (!unit) {
    return (
      <main className="min-h-screen bg-gray-50 pt-16 flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-md">
          <span className="text-6xl mb-4 block" aria-hidden="true">🔍</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
            Unit not found
          </h1>
          <p className="text-gray-500 mb-8">
            There is no unit with ID <strong>{unitId}</strong>. Please choose a
            valid unit from the navigation above.
          </p>
          <Link
            to="/"
            className="bg-indigo-700 hover:bg-indigo-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const headerGradient = headerBgMap[unit.color] ?? headerBgMap.indigo;
  const badgeCls = badgeBgMap[unit.color] ?? badgeBgMap.indigo;
  const accentCls = accentMap[unit.color] ?? accentMap.indigo;

  return (
    <main className="min-h-screen bg-gray-50 pt-16">
      {/* ── Unit Header ── */}
      <header
        className={`bg-gradient-to-br ${headerGradient} text-white py-14 px-6`}
      >
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 text-sm">
            <ol className="flex items-center gap-2 text-indigo-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="select-none">›</li>
              <li className="text-white font-medium" aria-current="page">
                Unit {unit.id}
              </li>
            </ol>
          </nav>

          <span
            className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 ${badgeCls}`}
          >
            Unit {unit.id}
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
            {unit.title}
          </h1>

          <p className="text-indigo-100 text-lg max-w-2xl leading-relaxed">
            {unit.contentSummary}
          </p>

          {/* Topics */}
          <ul
            className="flex flex-wrap gap-2 mt-6"
            aria-label="Topics covered in this unit"
          >
            {unit.topics.map((topic) => (
              <li
                key={topic}
                className="text-sm bg-white/10 border border-white/20 text-white px-3 py-1 rounded-full"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* ── Content Sections ── */}
      <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-8">
        {/* Introduction */}
        <PlaceholderSection icon="📖" title="Introduction" id="introduction">
          <p className="text-gray-600 leading-relaxed">
            This section provides an overview of the key ideas and context
            covered in <strong>{unit.title}</strong>. Use it to orient yourself
            before diving into the exercises and solutions below.
          </p>
          <div className="mt-4 p-4 rounded-lg bg-gray-50 border border-dashed border-gray-300 text-gray-400 text-sm italic">
            Placeholder — introductory content for Unit {unit.id} will appear here.
          </div>
        </PlaceholderSection>

        {/* Key Concepts */}
        <PlaceholderSection icon="💡" title="Key Concepts" id="key-concepts">
          <p className="text-gray-600 leading-relaxed mb-4">
            The following concepts are central to this unit. Make sure you are
            comfortable with each before attempting the exercises.
          </p>
          <ul className="space-y-2">
            {unit.topics.map((topic) => (
              <li
                key={topic}
                className={`flex items-start gap-3 text-gray-700 border-l-4 pl-3 ${accentCls}`}
              >
                <span className="font-semibold">{topic}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 p-4 rounded-lg bg-gray-50 border border-dashed border-gray-300 text-gray-400 text-sm italic">
            Placeholder — detailed concept explanations for Unit {unit.id} will appear here.
          </div>
        </PlaceholderSection>

        {/* ══════════════════════════════════════════════════════════════════
         * CONTENT INJECTION POINT
         * ══════════════════════════════════════════════════════════════════
         *
         * TODO: Replace the placeholder block below with the parsed content
         * from the corresponding HTML solutions file:
         *
         *   ../Unit/unit{unit.id}_solutions.html
         *
         * Recommended options:
         *   Option A — dangerouslySetInnerHTML (quick, raw HTML):
         *     import htmlContent from "../Unit/unit1_solutions.html?raw";
         *     <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(htmlContent) }} />
         *
         *   Option B — Manual conversion (preferred, safer):
         *     Parse the HTML sections and map them to React JSX components.
         *
         * See Section 8.1 of the PRD for full details.
         * ══════════════════════════════════════════════════════════════════ */}
        <PlaceholderSection
          icon="🧩"
          title="Solutions & Exercises"
          id="solutions"
        >
          <p className="text-gray-600 leading-relaxed mb-4">
            Worked solutions to all exercises from Unit {unit.id} are presented
            below. Each solution is annotated with explanations where
            appropriate.
          </p>

          {/* ▼▼▼ REPLACE THIS BLOCK WITH ACTUAL UNIT CONTENT ▼▼▼ */}
          <div className="p-6 rounded-xl bg-amber-50 border-2 border-dashed border-amber-300 text-center">
            <span className="text-3xl block mb-3" aria-hidden="true">📄</span>
            <p className="text-amber-800 font-semibold mb-1">Content not yet injected</p>
            <p className="text-amber-700 text-sm">
              Replace this placeholder with parsed content from{" "}
              <code className="bg-amber-100 px-1 rounded font-mono">
                unit{unit.id}_solutions.html
              </code>
            </p>
          </div>
          {/* ▲▲▲ END PLACEHOLDER — DO NOT REMOVE COMMENTS ABOVE ▲▲▲ */}
        </PlaceholderSection>

        {/* Summary */}
        <PlaceholderSection icon="✅" title="Unit Summary" id="summary">
          <p className="text-gray-600 leading-relaxed">
            By the end of this unit you should have a solid understanding of the
            topics listed above. Review the key concepts and make sure you can
            apply them independently before moving on.
          </p>
          <div className="mt-4 p-4 rounded-lg bg-gray-50 border border-dashed border-gray-300 text-gray-400 text-sm italic">
            Placeholder — summary content for Unit {unit.id} will appear here.
          </div>
        </PlaceholderSection>

        {/* ── Previous / Next Navigation ── */}
        <nav
          aria-label="Unit navigation"
          className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t border-gray-200"
        >
          {/* Previous — hidden for Unit 1 (AC-08) */}
          {prevUnit ? (
            <Link
              to={`/unit/${prevUnit.id}`}
              className="flex-1 flex items-center gap-3 bg-white hover:bg-indigo-50 border border-gray-200 hover:border-indigo-400 text-gray-700 hover:text-indigo-700 rounded-xl px-5 py-4 transition-all duration-200 group"
            >
              <span className="text-2xl group-hover:-translate-x-1 transition-transform duration-200" aria-hidden="true">←</span>
              <span className="flex flex-col min-w-0">
                <span className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Previous</span>
                <span className="font-bold truncate">{prevUnit.title}</span>
              </span>
            </Link>
          ) : (
            /* Spacer so Next button stays right-aligned */
            <div className="flex-1" aria-hidden="true" />
          )}

          {/* Next — hidden for Unit 5 (AC-09) */}
          {nextUnit ? (
            <Link
              to={`/unit/${nextUnit.id}`}
              className="flex-1 flex items-center justify-end gap-3 bg-white hover:bg-indigo-50 border border-gray-200 hover:border-indigo-400 text-gray-700 hover:text-indigo-700 rounded-xl px-5 py-4 transition-all duration-200 group text-right"
            >
              <span className="flex flex-col min-w-0 items-end">
                <span className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Next</span>
                <span className="font-bold truncate">{nextUnit.title}</span>
              </span>
              <span className="text-2xl group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true">→</span>
            </Link>
          ) : (
            <div className="flex-1" aria-hidden="true" />
          )}
        </nav>
      </div>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 bg-white mt-4 py-8 text-center text-sm text-gray-400">
        NIS Units — Educational Course Materials &copy; {new Date().getFullYear()}
      </footer>
    </main>
  );
}
