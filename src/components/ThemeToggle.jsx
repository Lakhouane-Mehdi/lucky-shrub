import { useEffect, useState } from "react";

export default function ThemeToggle() {
  // The script in index.html has already picked the theme by the time this runs.
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark"
  );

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
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
      <span className="sr-only">
        {dark ? "Switch to light mode" : "Switch to dark mode"}
      </span>
    </button>
  );
}
