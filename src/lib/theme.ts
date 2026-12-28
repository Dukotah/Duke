// The two looks of the site: light and dark.
//
// ┌──────────────────────────────────────────────────────────────────────────┐
// │ To change which look new visitors get, edit this one line and rebuild.   │
// └──────────────────────────────────────────────────────────────────────────┘
export const DEFAULT_THEME: Theme = "light";

export type Theme = "light" | "dark";

/** Where a visitor's own choice is kept. */
export const THEME_KEY = "cbt-theme";

/** Tools that aren't part of the public site. They stay dark unless someone chose light. */
export const TOOL_ROUTES = /^\/(crm|report)(\/|$)/;

export function resolveTheme(pathname: string, saved: string | null, fallback: Theme = DEFAULT_THEME): Theme {
  if (saved === "light" || saved === "dark") return saved;
  return TOOL_ROUTES.test(pathname) ? "dark" : fallback;
}

// The dark values are the defaults in globals.css. Light overrides them here,
// under <html data-theme="light">. Tailwind classes read these variables
// (text-white is --color-white, bg-ink-0 is --bg-0), so the whole site follows.
// Every text color below passes WCAG AA on all four surfaces.
const LIGHT: Record<string, string> = {
  "--bg-0": "#FFFFFF", // page
  "--bg-1": "#F5F6F5", // tinted band
  "--bg-2": "#EDF0EE", // card
  "--bg-3": "#E0E5E2", // hover, selected
  "--text-warm": "#1A2326",
  "--text-2": "#3F4B50",
  "--text-3": "#525E63",
  "--hairline": "rgba(26,35,38,.17)",
  "--copper": "#94501F",
  "--logo-letters": "#FFFFFF",
  "--copper-bright": "#834316",
  "--copper-dim": "rgba(131,67,22,.42)",
  "--copper-glow": "rgba(148,80,31,.28)",
  // Tailwind's own names, which the dark design used directly.
  "--color-white": "#1A2326",
  "--color-zinc-300": "#39454A",
  "--color-zinc-400": "#4B575C",
  "--color-zinc-500": "#59656A",
  "--color-zinc-600": "#39454A",
  "--color-red-200": "#8A1C1C",
  "--color-red-300": "#8A1C1C",
  "--color-red-400": "#A32020",
  "--color-green-300": "#17603A",
  "--color-green-400": "#17603A",
  "--color-orange-300": "#8A3A10",
  "--color-orange-400": "#8A3A10",
  "--color-yellow-400": "#6F4E00",
};

// The footer in light mode: a dark band, so the page has a firm end.
const LIGHT_INK: Record<string, string> = {
  "--bg-1": "#1E292D",
  "--bg-2": "#2A373C",
  "--text-warm": "#F2F5F4",
  "--text-2": "#CDD5D6",
  "--text-3": "#B3BEC0",
  "--hairline": "rgba(242,245,244,.18)",
  "--copper": "#D9A273",
  "--logo-letters": "#1E292D",
  "--copper-bright": "#E6BC93",
  "--color-white": "#F2F5F4",
};

const css = (vars: Record<string, string>) =>
  Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");

/** Printed as a plain <style> in the root layout, because the CSS build drops [data-theme] rules. */
export const THEME_CSS = [
  `html[data-theme="light"]{color-scheme:light;${css(LIGHT)}}`,
  `html[data-theme="light"] .ink-band{${css(LIGHT_INK)}}`,
  `html[data-theme="light"] .bg-white{background-color:#fff}`,
  `html[data-theme="dark"]{color-scheme:dark}`,
  // Zinc 500 is too dim for text on the dark cards. The CRM doesn't use .theme-dark.
  `html[data-theme="dark"] .theme-dark{--color-zinc-500:#A1A1AA}`,
  // Older pages fade white text to 30 to 60 percent, which is too dim in both looks.
  `.theme-dark [class*="text-white/"]{color:var(--text-2)}`,
].join("");

/** Runs before the first paint, so a saved choice never flashes the other look. */
export const THEME_INIT_SCRIPT = `(function(){var s=null;try{s=localStorage.getItem(${JSON.stringify(THEME_KEY)})}catch(e){}document.documentElement.setAttribute("data-theme",s==="light"||s==="dark"?s:${TOOL_ROUTES}.test(location.pathname)?"dark":${JSON.stringify(DEFAULT_THEME)})})();`;

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
}

export function savedTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null; // private mode
  }
}
