"use client";
import React from "react";
import Link from "next/link";
import DashboardLayout from "../../components/DashboardLayout";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  Plus,
  Target,
  Upload,
} from "lucide-react";
import {
  FLASHCARD_DECKS,
  STUDY_RESOURCES,
  STUDY_SUBJECTS,
  WEEKLY_STUDY_HOURS,
} from "../../data/studyData";

export default function Dashboard() {
  const maxHours = Math.max(...WEEKLY_STUDY_HOURS.map((d) => d.hours));

  return (
    <DashboardLayout>
      {/* 1. Personalised Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5] dark:text-[#A5B4FC] mb-1.5">
            Student Workspace
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
            Welcome back, Mario
          </h1>
          <p className="text-[#64748B] dark:text-[#9CA3AF] text-sm sm:text-base mt-1">
            You have 2 active study plans and 14 cards due for review today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F59E0B]/10 dark:bg-[#FBBF24]/15 border border-[#F59E0B]/25 dark:border-[#FBBF24]/25 text-[#B45309] dark:text-[#FBBF24] text-xs font-semibold">
            <Clock size={14} /> ECON 101 Midterm in 6 days
          </span>
          <Link
            href="/dashboard/generate"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] text-sm font-semibold transition-colors"
          >
            <Upload size={15} /> Upload Material
          </Link>
        </div>
      </div>

      {/* 2. Main Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Left: Continue Learning Spotlight (7 cols) */}
        <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 px-2.5 py-1 rounded-full">
                <CheckCircle2 size={13} /> Continue Learning
              </span>
              <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                Last studied 2 hours ago
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-2">
              ECON 101: Market Forces &amp; Elasticity
            </h2>
            <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] leading-relaxed mb-6">
              Pick up where you left off—review 5 remaining elasticity flashcards
              or complete Tutorial Set 4 before your next lecture.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-[#64748B] dark:text-[#9CA3AF]">
                  Module Completion
                </span>
                <span className="text-[#0D9488] dark:text-[#2DD4BF] font-semibold">
                  78% complete
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-[#12131A] overflow-hidden">
                <div className="h-full w-[78%] rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/dashboard/decks"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] text-sm font-semibold transition-colors"
              >
                <Layers size={16} /> Review Flashcards
              </Link>
              <Link
                href="/dashboard/exam"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5]/50 text-[#1E293B] dark:text-[#E5E7EB] text-sm font-medium transition-colors"
              >
                <Target size={16} /> Practice Questions
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Weekly Study Activity (5 cols) */}
        <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                Study Rhythm
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
                13.6 focused hours this week
              </p>
            </div>
            <span className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 px-2.5 py-1 rounded-full">
              5-day streak
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2.5 items-end h-32 pt-2">
            {WEEKLY_STUDY_HOURS.map((item) => {
              const heightPct = Math.round((item.hours / maxHours) * 100);
              const isPeak = item.hours === maxHours;
              return (
                <div
                  key={item.day}
                  className="flex flex-col items-center gap-2 h-full justify-end"
                >
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all ${
                        isPeak
                          ? "bg-[#4F46E5] dark:bg-[#A5B4FC]"
                          : "bg-[#E2E8F0] dark:bg-[#303241] hover:bg-[#4F46E5]/60 dark:hover:bg-[#A5B4FC]/60"
                      }`}
                      style={{ height: `${heightPct}%` }}
                      title={`${item.day}: ${item.hours} hrs`}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[#64748B] dark:text-[#9CA3AF]">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Subject & Topic Collections */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
            Your Subjects
          </h2>
          <Link
            href="/dashboard/library"
            className="text-sm font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline inline-flex items-center gap-1"
          >
            Browse Study Library <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {STUDY_SUBJECTS.map((sub) => {
            const barColor =
              sub.accent === "teal"
                ? "bg-[#0D9488] dark:bg-[#2DD4BF]"
                : sub.accent === "amber"
                ? "bg-[#F59E0B] dark:bg-[#FBBF24]"
                : "bg-[#4F46E5] dark:bg-[#A5B4FC]";

            return (
              <Link
                key={sub.id}
                href="/dashboard/library"
                className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5]/50 dark:hover:border-[#A5B4FC]/50 rounded-2xl p-5 transition-colors group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F1F5F9] dark:bg-[#12131A] text-[#64748B] dark:text-[#9CA3AF]">
                    {sub.code}
                  </span>
                  <span className="text-xs font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                    {sub.progress}%
                  </span>
                </div>
                <h3 className="font-semibold text-sm text-[#1E293B] dark:text-[#E5E7EB] group-hover:text-[#4F46E5] dark:group-hover:text-[#A5B4FC] transition-colors mb-1 line-clamp-1">
                  {sub.name}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mb-4">
                  {sub.topicsCount} topics • {sub.resourcesCount} materials
                </p>
                <div className="h-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#12131A] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${barColor}`}
                    style={{ width: `${sub.progress}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Recent Materials & Quick Decks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recently Accessed Materials (8 cols) */}
        <section className="lg:col-span-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
              Recently Accessed Materials
            </h2>
            <Link
              href="/dashboard/library"
              className="text-sm font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl divide-y divide-[#E2E8F0] dark:divide-[#303241] overflow-hidden">
            {STUDY_RESOURCES.slice(0, 4).map((res) => (
              <div
                key={res.id}
                className="p-4 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] dark:hover:bg-[#12131A]/60 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] flex items-center justify-center text-[#4F46E5] dark:text-[#A5B4FC] shrink-0">
                    <FileText size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-[#1E293B] dark:text-[#E5E7EB] truncate">
                        {res.title}
                      </h4>
                      {res.verified && (
                        <CheckCircle2
                          size={14}
                          className="text-[#0D9488] dark:text-[#2DD4BF] shrink-0"
                        />
                      )}
                    </div>
                    <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
                      {res.subjectCode} • {res.type} • {res.updatedAt}
                    </p>
                  </div>
                </div>

                <Link
                  href="/dashboard/library"
                  className="text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline shrink-0"
                >
                  Open
                </Link>
              </div>
            ))}

            <div className="p-3.5 bg-[#F8FAFC] dark:bg-[#12131A]/40">
              <Link
                href="/dashboard/generate"
                className="w-full py-2.5 border border-dashed border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5] dark:hover:border-[#A5B4FC] rounded-xl text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF] hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] flex items-center justify-center gap-2 transition-colors"
              >
                <Plus size={15} /> Upload New Handout or Past Paper
              </Link>
            </div>
          </div>
        </section>

        {/* Flashcard Decks Quick Access (4 cols) */}
        <section className="lg:col-span-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
              Study Decks
            </h2>
            <Link
              href="/dashboard/decks"
              className="text-sm font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
            >
              Studio
            </Link>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-5 space-y-3">
            {FLASHCARD_DECKS.map((deck) => (
              <Link
                key={deck.id}
                href="/dashboard/decks"
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5]/50 dark:hover:border-[#A5B4FC]/50 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <BookOpen
                    size={16}
                    className="text-[#4F46E5] dark:text-[#A5B4FC] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1E293B] dark:text-[#E5E7EB] truncate group-hover:text-[#4F46E5] dark:group-hover:text-[#A5B4FC]">
                      {deck.title}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                      {deck.subjectCode} • {deck.cards.length} cards
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={15}
                  className="text-[#64748B] dark:text-[#9CA3AF] shrink-0"
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
