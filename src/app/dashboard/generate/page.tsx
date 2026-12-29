"use client";
import React from "react";
import DashboardLayout from "../../../components/DashboardLayout";
import UploadView from "../../../components/LandingPage/Uploadview";
import ProcessingView from "../../../components/LandingPage/ProcessingView";
import ResultsView from "../../../components/LandingPage/Resultview";
import { useAppStore } from "../../../store/useAppStore";

export default function SmartPrepPage() {
  const { processing, resultsReady } = useAppStore();

  return (
    <DashboardLayout>
      <div className="-mt-16">
        {!processing && !resultsReady && <UploadView />}
        {processing && <ProcessingView />}
        {resultsReady && <ResultsView />}
      </div>
    </DashboardLayout>
  );
}
