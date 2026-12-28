import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import html from "../../../index.html?raw";
import ThemeToggle from "./ThemeToggle";

const root = document.documentElement;

// The theme is first chosen by the inline script in index.html, so run the real one.
const themeScript = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function openPage({ system = "light", saved } = {}) {
  if (saved) localStorage.setItem("theme", saved);
  vi.stubGlobal("matchMedia", () => ({ matches: system === "dark" }));
  new Function(themeScript)();
  render(<ThemeToggle />);
}

function blockStorage() {
  vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
    throw new DOMException("Access is denied", "SecurityError");
  });
}

beforeEach(() => {
  localStorage.clear();
  delete root.dataset.theme;
});

describe("theme", () => {
  it.each([
    { system: "light", saved: undefined, expected: "light" },
    { system: "dark", saved: undefined, expected: "dark" },
    { system: "light", saved: "dark", expected: "dark" },
    { system: "dark", saved: "light", expected: "light" },
  ])("system $system + saved $saved shows $expected", ({ system, saved, expected }) => {
    openPage({ system, saved });

    expect(root.dataset.theme).toBe(expected);
  });

  it("saves nothing until the visitor clicks", async () => {
    const user = userEvent.setup();
    openPage();
    expect(localStorage.getItem("theme")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Switch to dark mode" }));

    expect(root.dataset.theme).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });

  it("still works when the browser blocks storage", async () => {
    const user = userEvent.setup();
    blockStorage();
    openPage({ system: "dark" });
    expect(root.dataset.theme).toBe("dark");

    await user.click(screen.getByRole("button", { name: "Switch to light mode" }));

    expect(root.dataset.theme).toBe("light");
  });
});
