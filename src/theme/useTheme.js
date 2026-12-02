import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { getTheme, setTheme, subscribe } from "./theme";

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");

  // Tugma joylashgan nuqtadan doira shaklida ochiladigan almashtirish
  const toggle = async (origin) => {
    const next = theme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduce) {
      setTheme(next);
      return;
    }

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? 0;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });
      await transition.ready;
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } catch {
      /* o'tish bekor qilindi — tema baribir almashgan */
    }
  };

  return { theme, toggle };
}
