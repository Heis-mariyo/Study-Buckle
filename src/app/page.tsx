"use client";
import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import { useAppStore } from "../store/useAppStore";
import ProcessingView from "@/components/LandingPage/ProcessingView";
import ResultsView from "@/components/LandingPage/Resultview";
import UploadView from "@/components/LandingPage/Uploadview";
import LandingPage from "@/components/LandingPage/LandingPage";

const App = () => {
  const { appMode, processing, resultsReady, setScrolled } = useAppStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setScrolled]);

  return (
    <div className="min-h-screen font-sans antialiased bg-[#F8FAFC] dark:bg-[#12131A] text-[#1E293B] dark:text-[#E5E7EB] selection:bg-[#4F46E5] selection:text-white dark:selection:bg-[#A5B4FC] dark:selection:text-[#12131A]">
      <Navbar />

      {!appMode && <LandingPage />}

      {appMode && !processing && !resultsReady && <UploadView />}

      {appMode && processing && <ProcessingView />}

      {appMode && resultsReady && <ResultsView />}
    </div>
  );
};

export default App;
