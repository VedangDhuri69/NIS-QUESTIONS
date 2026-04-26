/**
 * src/components/ThemeChanger.jsx
 *
 * A floating theme picker panel that lives in the Navbar.
 * Shows a palette icon button; clicking opens a popover with 4 theme options.
 */

import { useState, useRef, useEffect } from "react";
import { useTheme, THEMES } from "../contexts/ThemeContext.jsx";

export default function ThemeChanger() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const btnRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const current = THEMES.find((t) => t.id === theme);

  return (
    <div style={{ position: "relative" }}>
      {/* Trigger button */}
      <button
        ref={btnRef}
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        aria-expanded={open}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          padding: "6px 12px",
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.12)",
          background: open
            ? "rgba(255,255,255,0.1)"
            : "rgba(255,255,255,0.05)",
          cursor: "pointer",
          transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s",
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--nav-text, #e2e8f0)",
          boxShadow: open ? "0 0 12px rgba(99,102,241,0.25)" : "none",
        }}
      >
        <span style={{ fontSize: "16px" }}>{current?.icon}</span>
        <span
          className="hidden sm:inline"
          style={{ fontSize: "12px", opacity: 0.8 }}
        >
          {current?.label}
        </span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="currentColor"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.25s",
            opacity: 0.6,
          }}
        >
          <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          ref={panelRef}
          style={{
            position: "absolute",
            top: "calc(100% + 10px)",
            right: 0,
            width: "200px",
            background: "var(--panel-bg, rgba(13,15,26,0.95))",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
            padding: "8px",
            boxShadow: "0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
            zIndex: 100,
            animation: "themeDropIn 0.2s cubic-bezier(0.22,1,0.36,1) forwards",
          }}
        >
          <p
            style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(148,163,184,0.6)",
              padding: "4px 8px 8px",
              margin: 0,
            }}
          >
            Choose theme
          </p>

          {THEMES.map((t) => {
            const isActive = t.id === theme;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "8px 10px",
                  borderRadius: "10px",
                  border: isActive
                    ? "1px solid rgba(99,102,241,0.4)"
                    : "1px solid transparent",
                  background: isActive
                    ? "rgba(99,102,241,0.15)"
                    : "transparent",
                  cursor: "pointer",
                  transition: "background 0.15s, border-color 0.15s",
                  textAlign: "left",
                  marginBottom: "2px",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.background = "transparent";
                }}
              >
                <span style={{ fontSize: "18px" }}>{t.icon}</span>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: isActive ? "#a5b4fc" : "var(--nav-text, #e2e8f0)",
                      lineHeight: 1.2,
                    }}
                  >
                    {t.label}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "rgba(148,163,184,0.6)",
                      marginTop: "2px",
                    }}
                  >
                    {t.description}
                  </div>
                </div>
                {isActive && (
                  <span
                    style={{
                      marginLeft: "auto",
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#818cf8",
                      boxShadow: "0 0 6px #818cf8",
                      flexShrink: 0,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
