"use client";

import { themeColors } from "@/lib/theme";
import { MoonIcon, SunIcon } from "./icons";

/**
 * The current theme lives on <html data-theme>, set before paint by the inline
 * script in the layout. Both icons are rendered and CSS picks one, so the
 * server HTML never mismatches the client.
 */
export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[next]);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked — theme still applies for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="group inline-flex size-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
    >
      <SunIcon className="in-data-[theme=light]:hidden" />
      <MoonIcon className="hidden in-data-[theme=light]:block" />
      <span className="sr-only in-data-[theme=light]:hidden">{toLight}</span>
      <span className="sr-only hidden in-data-[theme=light]:inline">{toDark}</span>
    </button>
  );
}
