/**
 * src/main.jsx
 *
 * Application entry point for the Units educational SPA.
 *
 * - Mounts the React app to <div id="root"> in public/index.html.
 * - Wraps <App> with <BrowserRouter> to enable client-side routing
 *   with React Router DOM v6.
 * - Imports global Tailwind CSS styles.
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
