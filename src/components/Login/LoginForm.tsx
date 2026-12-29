"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, LogIn } from "lucide-react";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "/dashboard";
  };

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-8 shadow-sm animate-fade-in-up">
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#A5B4FC] mb-1.5">
          Student Portal
        </p>
        <h1 className="font-serif text-3xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-1.5">
          Welcome back
        </h1>
        <p className="text-[#64748B] dark:text-[#9CA3AF] text-sm">
          Log in to continue your study plans and revision decks.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleLogin}>
        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF] uppercase tracking-wider">
            Email Address
          </label>
          <input
            type="email"
            placeholder="student@university.edu"
            required
            className="w-full bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] rounded-xl px-4 py-3 text-sm text-[#1E293B] dark:text-[#E5E7EB] placeholder-[#64748B]/60 dark:placeholder-[#9CA3AF]/60 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#A5B4FC] transition-colors"
            suppressHydrationWarning
          />
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF] uppercase tracking-wider">
              Password
            </label>
            <a
              href="#"
              className="text-xs font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
            >
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              className="w-full bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] rounded-xl px-4 py-3 pr-10 text-sm text-[#1E293B] dark:text-[#E5E7EB] placeholder-[#64748B]/60 dark:placeholder-[#9CA3AF]/60 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#A5B4FC] transition-colors"
              suppressHydrationWarning
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB] transition-colors cursor-pointer"
              suppressHydrationWarning
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
          suppressHydrationWarning
        >
          Log In <LogIn size={17} />
        </button>
      </form>

      {/* Footer */}
      <div className="mt-7 text-center border-t border-[#E2E8F0] dark:border-[#303241] pt-5">
        <p className="text-[#64748B] dark:text-[#9CA3AF] text-sm mb-3">
          New to Study Buckle?{" "}
          <Link
            href="/signup"
            className="text-[#4F46E5] dark:text-[#A5B4FC] font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
        <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
          By continuing, you agree to our{" "}
          <a href="#" className="underline hover:text-[#1E293B] dark:hover:text-[#E5E7EB]">
            Terms
          </a>{" "}
          and{" "}
          <a href="#" className="underline hover:text-[#1E293B] dark:hover:text-[#E5E7EB]">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
