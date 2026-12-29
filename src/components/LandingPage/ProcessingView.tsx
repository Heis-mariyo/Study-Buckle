import React from "react";
import { Brain, CheckCircle2 } from "lucide-react";

const ProcessingView = () => (
  <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#12131A] pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center">
    <div className="relative w-24 h-24 mb-8">
      <div className="absolute inset-0 border-4 border-[#E2E8F0] dark:border-[#303241] rounded-full" />
      <div className="absolute inset-0 border-4 border-t-[#4F46E5] dark:border-t-[#A5B4FC] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Brain className="w-9 h-9 text-[#4F46E5] dark:text-[#A5B4FC]" />
      </div>
    </div>
    <h2 className="font-serif text-3xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-3">
      Organising your study kit...
    </h2>
    <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] mb-8">
      Preparing likely questions, flashcards, and key takeaways.
    </p>
    <div className="flex flex-col gap-3 text-sm text-[#64748B] dark:text-[#9CA3AF] max-w-sm w-full bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-5 text-left shadow-sm">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
        <span>Scanning document structure</span>
      </div>
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
        <span>Extracting key concepts &amp; definitions</span>
      </div>
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-4 h-4 text-[#4F46E5] dark:text-[#A5B4FC] shrink-0 animate-pulse" />
        <span>Generating tutorial questions &amp; cards</span>
      </div>
    </div>
  </div>
);

export default ProcessingView;
