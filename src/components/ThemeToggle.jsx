import { useEffect, useState } from "react";
function readSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const saved = readSavedTheme();
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Ignore localStorage errors 
    }
  }

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
      <span className="sr-only">
        {dark ? "Switch to light mode" : "Switch to dark mode"}
      </span>
    </button>
  );
}
