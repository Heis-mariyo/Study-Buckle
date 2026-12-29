"use client";
import React, { useState } from "react";
import {
  Clock,
  Share2,
  Zap,
  FileText,
  Brain,
  Sparkles,
  BookOpen,
  CheckCircle2,
  TrendingUp,
  RotateCw,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import MOCK_RESULTS from "./MockResults";

const ResultsView = () => {
  const { resetApp, activeTab, setActiveTab } = useAppStore();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<number, boolean>>({});
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleReveal = (id: number) => {
    setRevealedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#12131A] pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-1.5">
              <CheckCircle2 size={14} /> Study Kit Ready
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
              Econ 101: Lecture 4
            </h2>
            <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] flex items-center gap-2 mt-1">
              <Clock size={14} /> Processed just now • 3 pages analysed
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-2 bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-[#1E293B] dark:text-[#E5E7EB] text-sm font-medium rounded-lg flex items-center gap-2 hover:border-[#4F46E5]/50 transition-colors cursor-pointer"
            >
              <Share2 size={15} /> Share
            </button>
            <button
              type="button"
              onClick={resetApp}
              className="px-4 py-2 bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Upload New
            </button>
          </div>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] p-4 rounded-xl border border-[#E2E8F0] dark:border-[#303241] flex items-center gap-4">
            <div className="w-11 h-11 bg-[#4F46E5]/10 dark:bg-[#A5B4FC]/15 rounded-xl flex items-center justify-center text-[#4F46E5] dark:text-[#A5B4FC] font-bold text-sm">
              85%
            </div>
            <div>
              <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] uppercase font-semibold tracking-wider">
                Predictability
              </p>
              <p className="font-semibold text-sm text-[#1E293B] dark:text-[#E5E7EB]">
                High Confidence
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] p-4 rounded-xl border border-[#E2E8F0] dark:border-[#303241] flex items-center gap-4">
            <div className="w-11 h-11 bg-[#0D9488]/10 dark:bg-[#2DD4BF]/15 rounded-xl flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
              <Brain size={20} />
            </div>
            <div>
              <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] uppercase font-semibold tracking-wider">
                Key Topics
              </p>
              <p className="font-semibold text-sm text-[#1E293B] dark:text-[#E5E7EB]">
                5 Identified
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] p-4 rounded-xl border border-[#E2E8F0] dark:border-[#303241] flex items-center gap-4">
            <div className="w-11 h-11 bg-[#F59E0B]/10 dark:bg-[#FBBF24]/15 rounded-xl flex items-center justify-center text-[#D97706] dark:text-[#FBBF24]">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] uppercase font-semibold tracking-wider">
                Lecturer Pattern
              </p>
              <p className="font-semibold text-sm text-[#1E293B] dark:text-[#E5E7EB]">
                Graph Heavy
              </p>
            </div>
          </div>

          <div className="bg-[#4F46E5] dark:bg-[#A5B4FC] p-4 rounded-xl text-white dark:text-[#12131A] flex flex-col justify-center">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-sm">Exam Mode</span>
              <Zap size={16} />
            </div>
            <p className="text-xs opacity-85">Ready for timed mock practice</p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-64 shrink-0 space-y-2">
            {[
              { id: "questions", label: "Likely Questions", icon: FileText },
              { id: "flashcards", label: "Flashcards", icon: Zap },
              { id: "summary", label: "Smart Summary", icon: BookOpen },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A] font-semibold"
                      : "bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
                  }`}
                >
                  <tab.icon size={17} /> {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content Panel */}
          <div className="flex-1">
            {activeTab === "questions" && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                    Predicted Exam Questions
                  </h3>
                  <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                    {MOCK_RESULTS.questions.length} Questions
                  </span>
                </div>

                {MOCK_RESULTS.questions.map((q) => {
                  const selected = selectedAnswers[q.id];
                  const isRevealed = revealedQuestions[q.id];
                  return (
                    <div
                      key={q.id}
                      className="bg-[#FFFFFF] dark:bg-[#1C1E29] p-6 rounded-2xl border border-[#E2E8F0] dark:border-[#303241]"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider ${
                            q.type === "mcq"
                              ? "bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-[#A5B4FC]/15 dark:text-[#A5B4FC]"
                              : "bg-[#F59E0B]/10 text-[#B45309] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]"
                          }`}
                        >
                          {q.type}
                        </span>
                        {q.difficulty && (
                          <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                            Difficulty: {q.difficulty}
                          </span>
                        )}
                      </div>

                      <p className="text-base font-medium text-[#1E293B] dark:text-[#E5E7EB] mb-4 leading-relaxed">
                        {q.q}
                      </p>

                      {q.options && (
                        <div className="space-y-2 mb-4">
                          {q.options.map((opt) => {
                            const isThisSelected = selected === opt;
                            const isCorrect = opt === q.correct;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setSelectedAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: opt,
                                  }))
                                }
                                className={`w-full text-left text-sm p-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between ${
                                  isThisSelected && isCorrect
                                    ? "bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 border-[#0D9488] dark:border-[#2DD4BF] text-[#0D9488] dark:text-[#2DD4BF] font-medium"
                                    : isThisSelected
                                    ? "bg-[#F59E0B]/10 border-[#F59E0B] dark:border-[#FBBF24] text-[#B45309] dark:text-[#FBBF24]"
                                    : "bg-[#F8FAFC] dark:bg-[#12131A] border-[#E2E8F0] dark:border-[#303241] text-[#1E293B] dark:text-[#E5E7EB] hover:border-[#4F46E5]/40"
                                }`}
                              >
                                <span>{opt}</span>
                                {isThisSelected && isCorrect && (
                                  <CheckCircle2 size={16} />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {isRevealed && (
                        <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] text-sm text-[#64748B] dark:text-[#9CA3AF] mb-4">
                          <strong className="text-[#0D9488] dark:text-[#2DD4BF]">
                            Key Point:
                          </strong>{" "}
                          {q.correct
                            ? `Correct answer: ${q.correct}.`
                            : "Focus on defining the core terms clearly and supporting with an example from Lecture 4."}
                        </div>
                      )}

                      <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#303241] flex gap-5 text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                        <button
                          type="button"
                          onClick={() => toggleReveal(q.id)}
                          className="hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] cursor-pointer"
                        >
                          {isRevealed ? "Hide Guidance" : "Reveal Answer Guidance"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === "flashcards" && (
              <div className="animate-fade-in-up">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                    Generated Flashcards
                  </h3>
                  <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                    Click any card to flip
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {MOCK_RESULTS.flashcards.map((card) => {
                    const flipped = !!flippedCards[card.id];
                    return (
                      <div
                        key={card.id}
                        onClick={() => toggleFlip(card.id)}
                        className="perspective h-60 cursor-pointer select-none"
                      >
                        <div
                          className={`relative preserve-3d w-full h-full duration-500 transition-transform ${
                            flipped ? "rotate-y-180" : ""
                          }`}
                        >
                          <div className="absolute backface-hidden w-full h-full bg-[#FFFFFF] dark:bg-[#1C1E29] rounded-2xl p-7 flex flex-col items-center justify-center text-center border border-[#E2E8F0] dark:border-[#303241]">
                            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4F46E5] dark:text-[#A5B4FC] mb-2">
                              Term
                            </span>
                            <h4 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                              {card.front}
                            </h4>
                            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-4 inline-flex items-center gap-1.5">
                              <RotateCw size={12} /> Click to flip
                            </p>
                          </div>
                          <div className="absolute rotate-y-180 backface-hidden w-full h-full bg-[#FFFFFF] dark:bg-[#1C1E29] rounded-2xl p-7 flex flex-col items-center justify-center text-center border-2 border-[#0D9488] dark:border-[#2DD4BF]">
                            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-2">
                              Definition
                            </span>
                            <p className="text-sm sm:text-base font-medium text-[#1E293B] dark:text-[#E5E7EB] leading-relaxed">
                              {card.back}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "summary" && (
              <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] dark:border-[#303241] animate-fade-in-up">
                <h3 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-4">
                  {MOCK_RESULTS.summary.title}
                </h3>
                <div className="p-4 bg-[#F1F5F9] dark:bg-[#12131A] rounded-xl mb-6 border-l-4 border-[#4F46E5] dark:border-[#A5B4FC]">
                  <h5 className="font-semibold text-[#4F46E5] dark:text-[#A5B4FC] text-xs uppercase tracking-wider mb-1 flex items-center gap-2">
                    <TrendingUp size={14} /> Lecturer Insight
                  </h5>
                  <p className="text-[#1E293B] dark:text-[#E5E7EB] text-sm leading-relaxed">
                    {MOCK_RESULTS.summary.lecturerFocus}
                  </p>
                </div>
                <h4 className="font-semibold text-[#64748B] dark:text-[#9CA3AF] mb-4 uppercase tracking-wider text-xs">
                  Core Concepts
                </h4>
                <ul className="space-y-3">
                  {MOCK_RESULTS.summary.keyPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#1E293B] dark:text-[#E5E7EB] leading-relaxed"
                    >
                      <span className="mt-2 w-2 h-2 bg-[#0D9488] dark:bg-[#2DD4BF] rounded-full shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
