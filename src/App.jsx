/**
 * src/App.jsx
 *
 * Root application component for the Units educational SPA.
 *
 * Responsibilities:
 * - Declares all client-side routes using React Router v6.
 * - Renders the persistent <Navbar> above all page content.
 * - Maps each route to its corresponding page component.
 *
 * Routes:
 *   /        → <Home>
 *   /unit/1  → <Unit1>  (unit1_solutions.html content)
 *   /unit/2  → <Unit2>  (unit2_complete.html content)
 *   /unit/3  → <Unit3>  (unit3_solutions.html content)
 *   /unit/4  → <Unit4>  (unit4_solutions.html content)
 *   /unit/5  → <Unit5>  (unit5_solutions.html content)
 *
 * To add a 6th unit: create Unit6.jsx in src/pages/units/, add its data
 * in src/data/units.js, and add a <Route path="/unit/6" ...> below.
 */

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home   from "./pages/Home.jsx";

// Individual unit pages — each loads its own raw HTML solutions file
import Unit1  from "./pages/units/Unit1.jsx";
import Unit2  from "./pages/units/Unit2.jsx";
import Unit3  from "./pages/units/Unit3.jsx";
import Unit4  from "./pages/units/Unit4.jsx";
import Unit5  from "./pages/units/Unit5.jsx";

export default function App() {
  return (
    <>
      {/* Sticky navigation — rendered on every route */}
      <Navbar />

      {/* Page content — Routes manage which component renders */}
      <Routes>
        {/* Home / landing page */}
        <Route path="/"       element={<Home />}  />

        {/* Individual unit pages */}
        <Route path="/unit/1" element={<Unit1 />} />
        <Route path="/unit/2" element={<Unit2 />} />
        <Route path="/unit/3" element={<Unit3 />} />
        <Route path="/unit/4" element={<Unit4 />} />
        <Route path="/unit/5" element={<Unit5 />} />

        {/* Catch-all 404 fallback */}
        <Route
          path="*"
          element={
            <main
              style={{ minHeight: "100vh", background: "var(--body-bg, #0d0f1a)", color: "var(--body-color, #e2e8f0)", transition: "background 0.35s ease" }}
              className="pt-16 flex flex-col items-center justify-center px-6 text-center"
            >
              <span className="text-6xl mb-4 block" aria-hidden="true">404</span>
              <h1 className="text-3xl font-extrabold mb-3" style={{ color: "var(--text-bright, #e2e8f0)" }}>Page not found</h1>
              <p className="mb-8" style={{ color: "var(--text-muted, #94a3b8)" }}>
                The page you are looking for does not exist.
              </p>
              <a
                href="/"
                className="bg-indigo-700 hover:bg-indigo-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
              >
                ← Back to Home
              </a>
            </main>
          }
        />
      </Routes>
    </>
  );
}

