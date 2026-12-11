"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

const options = [
  { value: "light", label: "浅色" },
  { value: "dark", label: "深色" },
  { value: "system", label: "自动" },
] as const;

export function ThemeToggle() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { theme, setTheme } = useTheme();

  if (!mounted) return <span className="theme-toggle-placeholder" aria-hidden="true" />;

  return (
    <div className="theme-switch" role="group" aria-label="背景色切换">
      {options.map((option) => {
        const active = theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            className={active ? "theme-option is-active" : "theme-option"}
            onClick={() => setTheme(option.value)}
            aria-pressed={active}
            title={`${option.label}模式`}
          >
            <span className={`theme-swatch swatch-${option.value}`} aria-hidden="true" />
            <span className="theme-option-label">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
