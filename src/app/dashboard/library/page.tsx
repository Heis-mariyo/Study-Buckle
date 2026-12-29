"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import DashboardLayout from "../../../components/DashboardLayout";
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Search,
  Sparkles,
  Target,
  Upload,
} from "lucide-react";
import { STUDY_RESOURCES, STUDY_SUBJECTS } from "../../../data/studyData";

const RESOURCE_TYPES = [
  "All",
  "Handout",
  "Past Questions",
  "Summary",
  "Flashcard Deck",
] as const;

export default function StudyLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredResources = useMemo(() => {
    return STUDY_RESOURCES.filter((item) => {
      const matchesSubject =
        selectedSubject === "All" || item.subjectCode === selectedSubject;
      const matchesType =
        selectedType === "All" || item.type === selectedType;
      const matchesSearch =
        !searchQuery.trim() ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subjectCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subjectName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSubject && matchesType && matchesSearch;
    });
  }, [searchQuery, selectedSubject, selectedType]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Flashcard Deck":
        return Layers;
      case "Past Questions":
        return Target;
      case "Summary":
        return Sparkles;
      default:
        return FileText;
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5] dark:text-[#A5B4FC] mb-1.5">
            Resource Discovery
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
            Study Library
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-[#9CA3AF] mt-1">
            Browse your organised handouts, past papers, summaries, and revision
            decks by subject.
          </p>
        </div>

        <Link
          href="/dashboard/generate"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#A5B4FC] dark:hover:bg-[#818CF8] text-white dark:text-[#12131A] text-sm font-semibold transition-colors self-start md:self-auto"
        >
          <Upload size={15} /> Add Material
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-4 sm:p-5 mb-7 space-y-4">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#9CA3AF]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, course code (e.g. ECON 101), or subject..."
            className="w-full bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#1E293B] dark:text-[#E5E7EB] placeholder-[#64748B] dark:placeholder-[#9CA3AF] focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#A5B4FC]"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Subject Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSubject("All")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedSubject === "All"
                  ? "bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A]"
                  : "bg-[#F1F5F9] dark:bg-[#12131A] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
              }`}
            >
              All Subjects
            </button>
            {STUDY_SUBJECTS.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedSubject(sub.code)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedSubject === sub.code
                    ? "bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A]"
                    : "bg-[#F1F5F9] dark:bg-[#12131A] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
                }`}
              >
                {sub.code}
              </button>
            ))}
          </div>

          {/* Resource Type Pills */}
          <div className="flex flex-wrap gap-1.5">
            {RESOURCE_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  selectedType === type
                    ? "border-[#0D9488] dark:border-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 text-[#0D9488] dark:text-[#2DD4BF]"
                    : "border-[#E2E8F0] dark:border-[#303241] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resource Cards */}
      {filteredResources.length === 0 ? (
        <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-12 text-center">
          <BookOpen
            size={28}
            className="mx-auto text-[#64748B] dark:text-[#9CA3AF] mb-3"
          />
          <h3 className="font-serif text-xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-1">
            No matching study materials
          </h3>
          <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] mb-5">
            Try clearing a filter or upload a new handout to build your library.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedSubject("All");
              setSelectedType("All");
            }}
            className="px-4 py-2 rounded-lg bg-[#F1F5F9] dark:bg-[#12131A] text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredResources.map((res) => {
            const Icon = getTypeIcon(res.type);
            const actionHref =
              res.type === "Flashcard Deck"
                ? "/dashboard/decks"
                : res.type === "Past Questions"
                ? "/dashboard/exam"
                : "/dashboard/generate";

            return (
              <div
                key={res.id}
                className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5]/50 dark:hover:border-[#A5B4FC]/50 rounded-2xl p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F1F5F9] dark:bg-[#12131A] text-[#4F46E5] dark:text-[#A5B4FC]">
                      <Icon size={13} /> {res.type}
                    </span>

                    {res.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                        <CheckCircle2 size={13} /> Verified
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF] mb-1">
                    {res.subjectCode} • {res.subjectName}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] leading-snug mb-3">
                    {res.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mb-5">
                    {res.sizeOrCount} • Updated {res.updatedAt}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#E2E8F0] dark:border-[#303241]">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#64748B] dark:text-[#9CA3AF]">
                      Study Progress
                    </span>
                    <span className="font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                      {res.progress}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#12131A] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]"
                      style={{ width: `${res.progress}%` }}
                    />
                  </div>
                  <Link
                    href={actionHref}
                    className="block w-full text-center py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] hover:bg-[#4F46E5] dark:hover:bg-[#A5B4FC] hover:text-white dark:hover:text-[#12131A] border border-[#E2E8F0] dark:border-[#303241] text-xs font-semibold text-[#1E293B] dark:text-[#E5E7EB] transition-colors"
                  >
                    Open Material
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
