"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  RotateCw,
  Sparkles,
  Upload,
} from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

const LandingPage = () => {
  const { startApp } = useAppStore();
  const [previewFlipped, setPreviewFlipped] = useState(false);
  const [selectedSampleOption, setSelectedSampleOption] = useState<string | null>(
    "Monopoly"
  );

  const sampleOptions = [
    "Perfect Competition",
    "Monopoly",
    "Oligopoly",
    "Monopolistic Competition",
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#12131A] text-[#1E293B] dark:text-[#E5E7EB]">
      {/* 1. Editorial Hero Section */}
      <header className="relative pt-28 pb-20 md:pt-36 md:pb-28 border-b border-[#E2E8F0] dark:border-[#303241] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                <span className="w-2 h-2 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
                Academic Study Companion • Built for focused exam prep
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight text-[#1E293B] dark:text-[#E5E7EB]">
                Turn dense lecture notes into{" "}
                <span className="italic text-[#4F46E5] dark:text-[#A5B4FC]">
                  structured mastery.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] dark:text-[#9CA3AF] max-w-xl leading-relaxed">
                <strong className="text-[#1E293B] dark:text-[#E5E7EB] font-semibold">
                  Study Buckle
                </strong>{" "}
                organises your handouts, past questions, and revision notes into
                clear study plans, active-recall flashcards, and verified
                tutorial practice so every study hour counts.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={startApp}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  <Upload size={18} />
                  Upload a Handout
                  <ArrowRight size={17} />
                </button>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5]/50 dark:hover:border-[#A5B4FC]/50 text-[#1E293B] dark:text-[#E5E7EB] font-medium rounded-xl transition-colors"
                >
                  Explore Student Dashboard
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#64748B] dark:text-[#9CA3AF]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-[#0D9488] dark:text-[#2DD4BF]"
                  />
                  PDFs, DOCX & lecture slides
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-[#0D9488] dark:text-[#2DD4BF]"
                  />
                  Instant flashcards & tutorial Q&amp;A
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-[#0D9488] dark:text-[#2DD4BF]"
                  />
                  Lecturer pattern insights
                </span>
              </div>
            </div>

            {/* Right Composed Study Workspace Preview */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#303241] pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#64748B] dark:text-[#9CA3AF]">
                      Active Study Plan
                    </p>
                    <h2 className="font-serif text-xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mt-0.5">
                      ECON 101 — Market Forces
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F59E0B]/10 text-[#B45309] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]">
                    <Clock size={12} /> Exam in 6d
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-[#64748B] dark:text-[#9CA3AF]">
                      Topic Readiness
                    </span>
                    <span className="text-[#0D9488] dark:text-[#2DD4BF] font-semibold">
                      78% Reviewed
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-[#12131A] overflow-hidden">
                    <div className="h-full w-[78%] rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
                  </div>
                </div>

                {/* Study Checklist */}
                <div className="space-y-2.5">
                  {[
                    {
                      title: "Supply & Demand Equilibrium",
                      meta: "Summary • 6 key concepts",
                      done: true,
                    },
                    {
                      title: "Price Elasticity Flashcards",
                      meta: "24 cards • 18 mastered",
                      done: true,
                    },
                    {
                      title: "Tutorial Set 4: Market Structures",
                      meta: "12 verified questions",
                      done: false,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241]"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            item.done
                              ? "bg-[#0D9488]/15 text-[#0D9488] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]"
                              : "bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-[#A5B4FC]/15 dark:text-[#A5B4FC]"
                          }`}
                        >
                          <CheckCircle2 size={13} />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
                        {item.done ? "Done" : "Resume"}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={startApp}
                  className="w-full py-2.5 rounded-xl bg-[#F1F5F9] dark:bg-[#12131A] hover:bg-[#E2E8F0]/70 dark:hover:bg-[#303241]/60 text-xs font-semibold text-[#1E293B] dark:text-[#E5E7EB] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles
                    size={14}
                    className="text-[#4F46E5] dark:text-[#A5B4FC]"
                  />
                  Try generating from your own notes
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Interactive Learning Preview (Flashcards + Tutorial Question) */}
      <section id="features" className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5] dark:text-[#A5B4FC] mb-3">
              Interactive Study Experience
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] leading-tight">
              Designed for active recall, not passive rereading.
            </h2>
            <p className="text-[#64748B] dark:text-[#9CA3AF] mt-3 text-base leading-relaxed">
              Every uploaded document becomes an interactive study kit—pair
              tactile flashcards with verified tutorial questions and concise
              explanations.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Flashcard Preview */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#F1F5F9] dark:bg-[#1C1E29]/60 border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                  <Layers size={14} /> Flashcard Studio Preview
                </span>
                <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                  Click card to flip
                </span>
              </div>

              <div
                onClick={() => setPreviewFlipped(!previewFlipped)}
                className="perspective h-64 cursor-pointer select-none"
              >
                <div
                  className={`relative preserve-3d w-full h-full duration-500 transition-transform ${
                    previewFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  <div className="absolute backface-hidden w-full h-full bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-xl p-7 flex flex-col items-center justify-center text-center shadow-sm">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#9CA3AF] mb-3">
                      Microeconomics • Concept
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                      Law of Diminishing Marginal Utility
                    </h3>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
                      <RotateCw size={13} /> Reveal definition
                    </span>
                  </div>

                  <div className="absolute rotate-y-180 backface-hidden w-full h-full bg-[#FFFFFF] dark:bg-[#1C1E29] border-2 border-[#0D9488] dark:border-[#2DD4BF] rounded-xl p-7 flex flex-col items-center justify-center text-center shadow-sm">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-3">
                      Definition
                    </span>
                    <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#E5E7EB] leading-relaxed">
                      As a consumer consumes more units of a good, the
                      additional satisfaction gained from each extra unit
                      eventually declines.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-[#64748B] dark:text-[#9CA3AF]">
                <span>Card 1 of 24</span>
                <Link
                  href="/dashboard/decks"
                  className="font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
                >
                  Open full Flashcards Studio →
                </Link>
              </div>
            </div>

            {/* Interactive Tutorial Question Preview */}
            <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 px-2.5 py-1 rounded-full">
                    <CheckCircle2 size={13} /> Verified Tutorial Question
                  </span>
                  <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                    ECON 101 • Past Paper Pattern
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1E293B] dark:text-[#E5E7EB] mb-5 leading-snug">
                  Which market structure is characterised by a single seller with
                  high barriers to entry?
                </h3>

                <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
                  {sampleOptions.map((opt) => {
                    const isSelected = selectedSampleOption === opt;
                    const isCorrect = opt === "Monopoly";
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedSampleOption(opt)}
                        className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${
                          isSelected && isCorrect
                            ? "border-[#0D9488] dark:border-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 text-[#0D9488] dark:text-[#2DD4BF]"
                            : isSelected
                            ? "border-[#F59E0B] dark:border-[#FBBF24] bg-[#F59E0B]/10 text-[#B45309] dark:text-[#FBBF24]"
                            : "border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5]/40 text-[#1E293B] dark:text-[#E5E7EB]"
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && isCorrect && <CheckCircle2 size={16} />}
                      </button>
                    );
                  })}
                </div>

                {selectedSampleOption && (
                  <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] text-sm text-[#64748B] dark:text-[#9CA3AF] leading-relaxed">
                    <strong className="text-[#1E293B] dark:text-[#E5E7EB]">
                      Explanation:
                    </strong>{" "}
                    A monopoly exists when a single firm supplies the entire
                    market and high barriers prevent new competitors from
                    entering.
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#303241] flex items-center justify-between text-xs">
                <span className="text-[#64748B] dark:text-[#9CA3AF]">
                  Includes step-by-step explanations &amp; mark schemes
                </span>
                <Link
                  href="/dashboard/exam"
                  className="font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
                >
                  Practice Tutorial Questions →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How Study Buckle Works (Editorial Split) */}
      <section
        id="how-it-works"
        className="py-20 md:py-24 bg-[#F1F5F9] dark:bg-[#1C1E29]/40 border-y border-[#E2E8F0] dark:border-[#303241]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#2DD4BF] mb-3">
                  From Handout to Mastery
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] leading-tight">
                  Three calm steps to exam confidence.
                </h2>
              </div>

              <div className="space-y-6">
                {[
                  {
                    step: "01",
                    title: "Upload your course material",
                    desc: "Drop in lecture PDFs, Word handouts, or past question papers. Study Buckle organises them by subject.",
                  },
                  {
                    step: "02",
                    title: "Extract concepts & lecturer patterns",
                    desc: "Identify recurring exam themes, core definitions, and high-yield formulas without sifting through 80-page slides.",
                  },
                  {
                    step: "03",
                    title: "Review with flashcards & tutorial practice",
                    desc: "Switch seamlessly between distraction-free flashcard sessions and verified tutorial questions.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-5 items-start">
                    <span className="font-serif text-2xl font-semibold text-[#4F46E5] dark:text-[#A5B4FC] pt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={startApp}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Start Your First Session <ArrowRight size={17} />
                </button>
              </div>
            </div>

            {/* Right: Resource Organisation Preview */}
            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9CA3AF]">
                    Study Library Snapshot
                  </span>
                  <span className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF]">
                    3 Subjects Organised
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      subject: "Microeconomics (ECON 101)",
                      resources: "4 handouts • 24 flashcards • 12 questions",
                      progress: "82%",
                      accent: "bg-[#4F46E5] dark:bg-[#A5B4FC]",
                    },
                    {
                      subject: "Logic & Philosophy (GST 101)",
                      resources: "2 handouts • 15 flashcards • 8 questions",
                      progress: "64%",
                      accent: "bg-[#0D9488] dark:bg-[#2DD4BF]",
                    },
                    {
                      subject: "Calculus II (MTH 202)",
                      resources: "3 handouts • 18 flashcards • 15 questions",
                      progress: "45%",
                      accent: "bg-[#F59E0B] dark:bg-[#FBBF24]",
                    },
                  ].map((course) => (
                    <div
                      key={course.subject}
                      className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <BookOpen
                            size={16}
                            className="text-[#4F46E5] dark:text-[#A5B4FC]"
                          />
                          <span className="font-semibold text-sm text-[#1E293B] dark:text-[#E5E7EB]">
                            {course.subject}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
                          {course.progress}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mb-3">
                        {course.resources}
                      </p>
                      <div className="h-1.5 rounded-full bg-[#E2E8F0] dark:bg-[#303241] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${course.accent}`}
                          style={{ width: course.progress }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Polished Academic Footer */}
      <footer className="py-14 bg-[#FFFFFF] dark:bg-[#12131A]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo.png"
                alt="Study Buckle Logo"
                className="w-7 h-7 object-contain"
              />
              <span className="font-serif text-lg font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                Study Buckle
              </span>
            </div>
            <p className="text-sm text-[#64748B] dark:text-[#9CA3AF]">
              Focused study plans, flashcards, and tutorial practice for modern
              students.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#64748B] dark:text-[#9CA3AF]">
            <Link
              href="/dashboard"
              className="hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/library"
              className="hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] transition-colors"
            >
              Study Library
            </Link>
            <Link
              href="/login"
              className="hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] transition-colors"
            >
              Sign up
            </Link>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-[#E2E8F0] dark:border-[#303241] flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#64748B] dark:text-[#9CA3AF]">
          <p>© {new Date().getFullYear()} Study Buckle. Study with clarity.</p>
          <p className="inline-flex items-center gap-1.5">
            <FileText size={13} /> Built for focused academic sessions
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
