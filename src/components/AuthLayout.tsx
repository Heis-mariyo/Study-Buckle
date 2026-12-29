import React from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#12131A] text-[#1E293B] dark:text-[#E5E7EB] relative flex flex-col justify-between px-4 py-6">
      {/* Top Bar */}
      <nav className="max-w-7xl w-full mx-auto px-2 sm:px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-[#4F46E5]/10 dark:bg-[#A5B4FC]/10 border border-[#E2E8F0] dark:border-[#303241] p-1.5 flex items-center justify-center">
            <img
              src="/images/logo.png"
              alt="Study Buckle Logo"
              className="object-contain w-full h-full"
            />
          </div>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#1E293B] dark:text-[#E5E7EB] group-hover:text-[#4F46E5] dark:group-hover:text-[#A5B4FC] transition-colors">
            Study Buckle
          </span>
        </Link>

        <ThemeToggle />
      </nav>

      {/* Content Container */}
      <main className="w-full max-w-md mx-auto my-10">{children}</main>

      {/* Minimal Footer */}
      <footer className="text-center text-xs text-[#64748B] dark:text-[#9CA3AF] pb-2">
        © {new Date().getFullYear()} Study Buckle. Academic study companion.
      </footer>
    </div>
  );
};

export default AuthLayout;
