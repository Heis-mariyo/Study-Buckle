import React from "react";
import { Upload, FileText, Clock, Brain, ArrowLeft } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

const UploadView = () => {
  const { handleUpload, uploading, resetApp } = useAppStore();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#12131A] pt-28 pb-16 flex items-center justify-center px-6">
      <div className="w-full max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 dark:bg-[#FBBF24]/15 text-[#B45309] dark:text-[#FBBF24] text-xs font-semibold mb-4">
            <Upload size={13} /> Quick Study Kit Generator
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-3">
            Ready to buckle down?
          </h2>
          <p className="text-[#64748B] dark:text-[#9CA3AF] text-base max-w-lg mx-auto">
            Upload handouts, past questions, or lecture notes to generate a
            structured study kit.
          </p>
        </div>

        <div
          onClick={handleUpload}
          className={`bg-[#FFFFFF] dark:bg-[#1C1E29] border-2 border-dashed ${
            uploading
              ? "border-[#4F46E5] dark:border-[#A5B4FC]"
              : "border-[#E2E8F0] dark:border-[#303241] hover:border-[#4F46E5] dark:hover:border-[#A5B4FC]"
          } rounded-2xl p-10 sm:p-14 text-center transition-all cursor-pointer group shadow-sm`}
        >
          <div className="w-16 h-16 bg-[#F1F5F9] dark:bg-[#12131A] rounded-2xl mx-auto flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-[#E2E8F0] dark:border-[#303241]">
            {uploading ? (
              <div className="animate-spin w-7 h-7 border-2 border-[#4F46E5] dark:border-[#A5B4FC] border-t-transparent rounded-full" />
            ) : (
              <Upload className="w-7 h-7 text-[#F59E0B] dark:text-[#FBBF24]" />
            )}
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] mb-2">
            {uploading ? "Uploading your material..." : "Drop files here or click to upload"}
          </h3>
          <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] mb-8">
            PDF, JPG, PNG, and DOCX supported
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
            <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
              <FileText size={16} className="text-[#4F46E5] dark:text-[#A5B4FC]" /> Handouts
            </div>
            <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
              <Clock size={16} className="text-[#F59E0B] dark:text-[#FBBF24]" /> Past Questions
            </div>
            <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8FAFC] dark:bg-[#12131A] border border-[#E2E8F0] dark:border-[#303241] text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
              <Brain size={16} className="text-[#0D9488] dark:text-[#2DD4BF]" /> Lecture Notes
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={resetApp}
          className="mt-8 mx-auto flex items-center gap-2 text-sm font-medium text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB] transition-colors cursor-pointer"
        >
          <ArrowLeft size={15} /> Back to Study Buckle home
        </button>
      </div>
    </div>
  );
};

export default UploadView;
