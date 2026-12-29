"use client";
import React from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const {
    scrolled,
    appMode,
    resetApp,
    startApp,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useAppStore();

  const elevated = scrolled || appMode;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-200 ${
        elevated
          ? "bg-[#FFFFFF]/90 dark:bg-[#12131A]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#303241] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button
          type="button"
          onClick={resetApp}
          className="flex items-center gap-3 cursor-pointer text-left group"
        >
          <div className="relative w-9 h-9 rounded-xl bg-[#4F46E5]/10 dark:bg-[#A5B4FC]/10 border border-[#E2E8F0] dark:border-[#303241] p-1.5 flex items-center justify-center">
            <img
              src="/images/logo.png"
              alt="Study Buckle Logo"
              className="object-contain w-full h-full"
            />
          </div>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#1E293B] dark:text-[#E5E7EB] group-hover:text-[#4F46E5] dark:group-hover:text-[#A5B4FC] transition-colors">
            Study Buckle
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[#64748B] dark:text-[#9CA3AF]">
          <a
            href="#features"
            className="hover:text-[#1E293B] dark:hover:text-[#E5E7EB] transition-colors"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="hover:text-[#1E293B] dark:hover:text-[#E5E7EB] transition-colors"
          >
            How it works
          </a>
          <Link
            href="/login"
            className="hover:text-[#1E293B] dark:hover:text-[#E5E7EB] transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="hover:text-[#1E293B] dark:hover:text-[#E5E7EB] transition-colors"
          >
            Sign up
          </Link>

          <div className="h-4 w-px bg-[#E2E8F0] dark:bg-[#303241]" />

          <ThemeToggle />

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] font-semibold rounded-lg transition-colors"
          >
            Student Dashboard <ArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg border border-[#E2E8F0] dark:border-[#303241] bg-[#FFFFFF] dark:bg-[#1C1E29] text-[#1E293B] dark:text-[#E5E7EB]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#FFFFFF] dark:bg-[#1C1E29] border-b border-[#E2E8F0] dark:border-[#303241] px-6 py-5 flex flex-col gap-3 md:hidden animate-fade-in shadow-lg">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]"
          >
            How it works
          </a>
          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]"
          >
            Sign up
          </Link>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                startApp();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A] font-semibold rounded-lg text-sm"
            >
              Try Interactive Demo
            </button>
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 text-center border border-[#E2E8F0] dark:border-[#303241] text-[#1E293B] dark:text-[#E5E7EB] font-medium rounded-lg text-sm"
            >
              Open Student Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
