"use client";
import React from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { Sun, Moon, CheckCircle2 } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

export default function SettingsPage() {
  const { theme, setTheme } = useAppStore();

  return (
    <DashboardLayout>
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5] dark:text-[#A5B4FC] mb-1.5">
          Preferences
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-2">
          Settings
        </h1>
        <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] mb-8">
          Personalise your Study Buckle reading environment and study defaults.
        </p>

        {/* Appearance Section */}
        <section className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6 mb-6">
          <h2 className="font-serif text-xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-1">
            Appearance
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mb-5">
            Choose a comfortable theme for daytime reading or late-night
            revision.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                theme === "light"
                  ? "border-[#4F46E5] bg-[#4F46E5]/5"
                  : "border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5]/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#F59E0B]">
                  <Sun size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                    Light Mode
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                    Crisp paper-like reading surface
                  </p>
                </div>
              </div>
              {theme === "light" && (
                <CheckCircle2 size={18} className="text-[#4F46E5]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                theme === "dark"
                  ? "border-[#A5B4FC] bg-[#A5B4FC]/10"
                  : "border-[#E2E8F0] dark:border-[#303241] hover:border-[#A5B4FC]/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#12131A] border border-[#303241] flex items-center justify-center text-[#A5B4FC]">
                  <Moon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                    Dark Mode
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                    Low-glare slate for night study
                  </p>
                </div>
              </div>
              {theme === "dark" && (
                <CheckCircle2 size={18} className="text-[#A5B4FC]" />
              )}
            </button>
          </div>
        </section>

        {/* Profile Summary */}
        <section className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6">
          <h2 className="font-serif text-xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-4">
            Student Profile
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241]">
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mb-0.5">
                Name
              </p>
              <p className="font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                Mario Izunobi
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241]">
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mb-0.5">
                Department
              </p>
              <p className="font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                Economics • Year 2
              </p>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
