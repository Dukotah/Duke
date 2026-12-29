"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { DEFAULT_THEME, THEME_KEY, TOOL_ROUTES, applyTheme, resolveTheme, savedTheme } from "@/lib/theme";

// The look lives on <html data-theme>. The root layout sets it before paint.
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isLight = () => document.documentElement.getAttribute("data-theme") === "light";
const isLightOnServer = () => DEFAULT_THEME === "light";

function useTheme() {
  const light = useSyncExternalStore(subscribeTheme, isLight, isLightOnServer);
  function toggle() {
    const next = light ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode: the choice lasts until the page closes */
    }
  }
  return { light, toggle };
}

/** The public site's toggle. The footer shows it. */
export default function ThemeToggle() {
  const { light, toggle } = useTheme();
  const Icon = light ? Moon : Sun;
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-warm-3 px-4 py-2 text-sm font-medium text-warm transition-colors hover:border-copper-bright"
    >
      <Icon size={15} aria-hidden="true" />
      {light ? "Use dark colors" : "Use light colors"}
    </button>
  );
}

/** The CRM and report pages have no public footer, so they keep the floating button. */
export function ToolThemeToggle() {
  const { light, toggle } = useTheme();
  const pathname = usePathname();

  // The script in the layout only runs on a full page load. This covers links
  // between the public site and the tools.
  useEffect(() => {
    applyTheme(resolveTheme(pathname, savedTheme()));
  }, [pathname]);

  if (!TOOL_ROUTES.test(pathname)) return null;
  const label = light ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="fixed bottom-24 left-4 z-50 inline-flex items-center gap-2 rounded-full border border-copper/60 bg-copper/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-copper-bright shadow-lg shadow-black/20 backdrop-blur transition-colors hover:border-copper hover:bg-copper/25 md:bottom-4"
    >
      {light ? <Moon size={15} /> : <Sun size={15} />}
      <span>{light ? "Dark" : "Light"}</span>
    </button>
  );
}
