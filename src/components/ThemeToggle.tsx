"use client";
import React, { useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useAppStore } from "../store/useAppStore";

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle = ({ className = "" }: ThemeToggleProps) => {
  const { theme, toggleTheme, initTheme } = useAppStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#303241] bg-[#FFFFFF] dark:bg-[#1C1E29] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] hover:border-[#4F46E5]/40 dark:hover:border-[#A5B4FC]/40 transition-colors cursor-pointer ${className}`}
    >
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
};

export default ThemeToggle;
