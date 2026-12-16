"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("gg-theme", next ? "dark" : "light");
    } catch {
      // localStorage unavailable — theme still applies for this view
    }
    setDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-control text-[15px] leading-none shadow-[0_2px_10px_rgba(120,120,120,0.35)] transition hover:scale-[1.3] hover:bg-control-hover active:scale-[1.12] active:bg-control-active sm:h-10 sm:w-10 sm:text-[17px] dark:shadow-[0_1px_2px_rgba(20,20,28,0.10),0_4px_10px_rgba(20,20,28,0.12),0_12px_28px_rgba(20,20,28,0.16)]"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
