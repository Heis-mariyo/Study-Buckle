"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "/login";
  };

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-8 shadow-sm animate-fade-in-up">
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF] mb-1.5">
          Get Started
        </p>
        <h1 className="font-serif text-3xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-1.5">
          Create your account
        </h1>
        <p className="text-[#64748B] dark:text-[#9CA3AF] text-sm">
          Organise lecture materials, flashcards, and tutorial practice in one
          place.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSignup}>
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF] uppercase tracking-wider">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Mario Izunobi"
            required
            className="w-full bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] rounded-xl px-4 py-3 text-sm text-[#1E293B] dark:text-[#E5E7EB] placeholder-[#64748B]/60 dark:placeholder-[#9CA3AF]/60 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#A5B4FC] transition-colors"
            suppressHydrationWarning
          />
        </div>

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
          <label className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF] uppercase tracking-wider">
            Password
          </label>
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
          className="w-full bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] font-semibold py-3 rounded-xl transition-colors mt-2 flex items-center justify-center gap-2 cursor-pointer"
          suppressHydrationWarning
        >
          Create Account <ArrowRight size={17} />
        </button>
      </form>

      {/* Footer */}
      <div className="mt-7 text-center border-t border-[#E2E8F0] dark:border-[#303241] pt-5">
        <p className="text-[#64748B] dark:text-[#9CA3AF] text-sm mb-3">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[#4F46E5] dark:text-[#A5B4FC] font-semibold hover:underline"
          >
            Log in
          </Link>
        </p>
        <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
          By signing up, you agree to our{" "}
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

export default SignupForm;
