const KEY = "theme";
const listeners = new Set();
const root = document.documentElement;
const COLORS = { light: "#f3f5f4", dark: "#0a0e1a" };

export const getTheme = () => (root.dataset.theme === "dark" ? "dark" : "light");

export const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

function apply(theme) {
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", COLORS[theme]);
  listeners.forEach((cb) => cb());
}

export function setTheme(theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage mavjud emas */
  }
  apply(theme);
}

// Foydalanuvchi o'zi tanlamagan bo'lsa, tizim sozlamasiga ergashadi
const media = window.matchMedia("(prefers-color-scheme: dark)");
media.addEventListener("change", (e) => {
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    /* storage mavjud emas */
  }
  if (!saved) apply(e.matches ? "dark" : "light");
});
