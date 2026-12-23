"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

export type ThemePreference = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: ThemePreference;
  resolvedTheme: "light" | "dark";
  setTheme: (t: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  resolvedTheme: "light",
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function applyThemeToDom(pref: ThemePreference): "light" | "dark" {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = pref === "system" ? (prefersDark ? "dark" : "light") : pref;
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", resolved === "dark");
    document.documentElement.dataset.theme = resolved;
  }
  return resolved;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreference>("light");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = (localStorage.getItem("henu-theme") as ThemePreference | null) || "light";
    setThemeState(stored);
    setResolvedTheme(applyThemeToDom(stored));

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => {
      const current = (localStorage.getItem("henu-theme") as ThemePreference | null) || "light";
      if (current === "system") {
        setResolvedTheme(applyThemeToDom("system"));
      }
    };
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  function setTheme(next: ThemePreference) {
    localStorage.setItem("henu-theme", next);
    setThemeState(next);
    setResolvedTheme(applyThemeToDom(next));
  }

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const options: Array<{ key: ThemePreference; label: string; icon: React.ReactNode }> = [
    { key: "light", label: "Light", icon: <Sun className="h-3.5 w-3.5" /> },
    { key: "dark", label: "Dark", icon: <Moon className="h-3.5 w-3.5" /> },
    { key: "system", label: "System", icon: <Monitor className="h-3.5 w-3.5" /> },
  ];

  return (
    <div
      className="inline-flex items-center rounded-xl border henu-border henu-surface p-0.5"
      role="group"
      aria-label="Theme preference"
    >
      {options.map((opt) => {
        const active = theme === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => setTheme(opt.key)}
            title={`${opt.label} Mode`}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              active
                ? "henu-active-nav"
                : "henu-text-muted hover:opacity-80"
            }`}
          >
            {opt.icon}
            <span className="hidden xl:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
