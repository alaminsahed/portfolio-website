"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import { Moon, Sun } from "lucide-react";

const ThemeChangeBtn = () => {
  const { resolvedTheme, setTheme } = useTheme();
  // false on the server and during hydration, true afterwards
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) return null;
  return (
    <button
      aria-label="Toggle Dark Mode"
      type="button"
      className="flex items-center justify-center rounded-2xl px-2 pt-1 transition-colors bg-zinc-100 hover:bg-zinc-700 dark:hover:bg-zinc-700"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {resolvedTheme === "dark" ? (
        <Sun className="h-5 w-5 fill-current text-orange-300" />
      ) : (
        <Moon className="h-5 w-5 fill-current text-slate-800" />
      )}
    </button>
  );
};

export default ThemeChangeBtn;
