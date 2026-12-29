"use client";
import React, { useMemo, useState } from "react";
import DashboardLayout from "../../../components/DashboardLayout";
import { CheckCircle2, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { TUTORIAL_QUESTIONS } from "../../../data/studyData";

export default function TutorialPracticePage() {
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    {}
  );
  const [openExplanations, setOpenExplanations] = useState<
    Record<string, boolean>
  >({});
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});

  const subjects = ["All", "ECON 101", "GST 101", "CSC 204"];

  const filteredQuestions = useMemo(() => {
    if (selectedSubject === "All") return TUTORIAL_QUESTIONS;
    return TUTORIAL_QUESTIONS.filter((q) => q.subjectCode === selectedSubject);
  }, [selectedSubject]);

  const completedCount = Object.values(completedIds).filter(Boolean).length;

  const handleSelectOption = (questionId: string, option: string) => {
    setSelectedOptions((prev) => ({ ...prev, [questionId]: option }));
    setOpenExplanations((prev) => ({ ...prev, [questionId]: true }));
    setCompletedIds((prev) => ({ ...prev, [questionId]: true }));
  };

  const toggleExplanation = (questionId: string) => {
    setOpenExplanations((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const toggleCompleted = (questionId: string) => {
    setCompletedIds((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#2DD4BF] mb-1.5">
            Guided Practice
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
            Tutorial Questions &amp; Practice
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-[#9CA3AF] mt-1">
            Work through verified tutorial problems with step-by-step
            explanations at your own pace.
          </p>
        </div>

        <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#1E293B] dark:text-[#E5E7EB] flex items-center gap-2 self-start md:self-auto">
          <CheckCircle2
            size={15}
            className="text-[#0D9488] dark:text-[#2DD4BF]"
          />
          {completedCount} of {TUTORIAL_QUESTIONS.length} Practiced
        </div>
      </div>

      {/* Subject Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-7">
        {subjects.map((sub) => (
          <button
            key={sub}
            type="button"
            onClick={() => setSelectedSubject(sub)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              selectedSubject === sub
                ? "bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A]"
                : "bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
            }`}
          >
            {sub === "All" ? "All Subjects" : sub}
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-5 max-w-4xl">
        {filteredQuestions.map((q, idx) => {
          const selected = selectedOptions[q.id];
          const isExplanationOpen = !!openExplanations[q.id];
          const isCompleted = !!completedIds[q.id];

          return (
            <article
              key={q.id}
              className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-6 sm:p-7"
            >
              {/* Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F1F5F9] dark:bg-[#12131A] text-[#4F46E5] dark:text-[#A5B4FC]">
                    Q{idx + 1} • {q.subjectCode}
                  </span>
                  <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                    {q.topic} • {q.difficulty}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {q.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                      <CheckCircle2 size={14} /> Verified Answer
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleCompleted(q.id)}
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                      isCompleted
                        ? "border-[#0D9488] dark:border-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 text-[#0D9488] dark:text-[#2DD4BF]"
                        : "border-[#E2E8F0] dark:border-[#303241] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
                    }`}
                  >
                    {isCompleted ? "Reviewed" : "Mark Reviewed"}
                  </button>
                </div>
              </div>

              {/* Question Prompt */}
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#1E293B] dark:text-[#E5E7EB] leading-snug mb-5">
                {q.question}
              </h2>

              {/* MCQ Options */}
              {q.options && (
                <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
                  {q.options.map((opt) => {
                    const isThisSelected = selected === opt;
                    const isCorrect = opt === q.correctOption;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt)}
                        className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${
                          isThisSelected && isCorrect
                            ? "border-[#0D9488] dark:border-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 text-[#0D9488] dark:text-[#2DD4BF]"
                            : isThisSelected
                            ? "border-[#F59E0B] dark:border-[#FBBF24] bg-[#F59E0B]/10 text-[#B45309] dark:text-[#FBBF24]"
                            : "border-[#E2E8F0] dark:border-[#303241] bg-[#F8FAFC] dark:bg-[#12131A] text-[#1E293B] dark:text-[#E5E7EB] hover:border-[#4F46E5]/50"
                        }`}
                      >
                        <span>{opt}</span>
                        {isThisSelected && isCorrect && (
                          <CheckCircle2 size={16} className="shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Explanation Toggle & Body */}
              <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#303241]">
                <button
                  type="button"
                  onClick={() => toggleExplanation(q.id)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline cursor-pointer"
                >
                  <HelpCircle size={14} />
                  {isExplanationOpen
                    ? "Hide Explanation"
                    : q.type === "theory"
                    ? "View Model Answer & Explanation"
                    : "View Explanation"}
                  {isExplanationOpen ? (
                    <ChevronUp size={14} />
                  ) : (
                    <ChevronDown size={14} />
                  )}
                </button>

                {isExplanationOpen && (
                  <div className="mt-3 p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] text-sm text-[#1E293B] dark:text-[#E5E7EB] leading-relaxed">
                    {q.correctOption && (
                      <p className="font-semibold text-[#0D9488] dark:text-[#2DD4BF] mb-1">
                        Correct Answer: {q.correctOption}
                      </p>
                    )}
                    <p className="text-[#64748B] dark:text-[#9CA3AF]">
                      {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
