"use client";
import React, { useState } from "react";
import DashboardLayout from "../../../components/DashboardLayout";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  RotateCw,
  Shuffle,
} from "lucide-react";
import { FLASHCARD_DECKS } from "../../../data/studyData";

export default function FlashcardsStudioPage() {
  const [selectedDeckId, setSelectedDeckId] = useState(FLASHCARD_DECKS[0].id);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardStatus, setCardStatus] = useState<
    Record<string, "mastered" | "review">
  >({});

  const activeDeck =
    FLASHCARD_DECKS.find((d) => d.id === selectedDeckId) ?? FLASHCARD_DECKS[0];
  const cards = activeDeck.cards;
  const currentCard = cards[cardIndex] ?? cards[0];

  const masteredCount = cards.filter(
    (c) => cardStatus[c.id] === "mastered"
  ).length;
  const progressPct = Math.round(((cardIndex + 1) / cards.length) * 100);

  const handleSelectDeck = (deckId: string) => {
    setSelectedDeckId(deckId);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const goNext = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % cards.length);
  };

  const goPrev = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const markCard = (status: "mastered" | "review") => {
    if (!currentCard) return;
    setCardStatus((prev) => ({ ...prev, [currentCard.id]: status }));
    goNext();
  };

  const handleRandomCard = () => {
    setIsFlipped(false);
    const next = Math.floor(Math.random() * cards.length);
    setCardIndex(next);
  };

  return (
    <DashboardLayout>
      {/* Header & Deck Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5] dark:text-[#A5B4FC] mb-1.5">
            Active Recall Studio
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
            Flashcards
          </h1>
          <p className="text-sm text-[#64748B] dark:text-[#9CA3AF] mt-1">
            Distraction-free revision. Click a card to reveal the answer, then
            mark your confidence.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FLASHCARD_DECKS.map((deck) => (
            <button
              key={deck.id}
              type="button"
              onClick={() => handleSelectDeck(deck.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                deck.id === activeDeck.id
                  ? "bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A]"
                  : "bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
              }`}
            >
              {deck.subjectCode}: {deck.title}
            </button>
          ))}
        </div>
      </div>

      {/* Focused Studio Container */}
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar & Stats */}
        <div className="bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-2xl p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2.5">
            <span className="font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
              Card {cardIndex + 1} of {cards.length} • {currentCard?.topic}
            </span>
            <span className="font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
              {masteredCount} / {cards.length} Mastered
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-[#12131A] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#4F46E5] dark:bg-[#A5B4FC] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Main 3D Flashcard */}
        {currentCard && (
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="perspective h-80 sm:h-96 cursor-pointer select-none mb-6"
          >
            <div
              className={`relative preserve-3d w-full h-full duration-500 transition-transform ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front */}
              <div className="absolute backface-hidden w-full h-full bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F1F5F9] dark:bg-[#12131A] text-[#64748B] dark:text-[#9CA3AF]">
                    {activeDeck.subjectCode} • {currentCard.topic}
                  </span>
                  {cardStatus[currentCard.id] === "mastered" && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10 text-[#0D9488] dark:text-[#2DD4BF]">
                      Mastered
                    </span>
                  )}
                  {cardStatus[currentCard.id] === "review" && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F59E0B]/10 dark:bg-[#FBBF24]/15 text-[#B45309] dark:text-[#FBBF24]">
                      Needs Review
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] dark:text-[#E5E7EB] leading-tight">
                  {currentCard.front}
                </h2>

                <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                  <RotateCw size={14} /> Click card to flip
                </span>
              </div>

              {/* Back */}
              <div className="absolute rotate-y-180 backface-hidden w-full h-full bg-[#FFFFFF] dark:bg-[#1C1E29] border-2 border-[#0D9488] dark:border-[#2DD4BF] rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-sm">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF] mb-4">
                  Answer &amp; Explanation
                </span>
                <p className="text-base sm:text-xl font-medium text-[#1E293B] dark:text-[#E5E7EB] leading-relaxed max-w-xl">
                  {currentCard.back}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-xs text-[#64748B] dark:text-[#9CA3AF]">
                  <RotateCw size={13} /> Click to return to prompt
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Review & Navigation Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous card"
              className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-[#1E293B] dark:text-[#E5E7EB] hover:border-[#4F46E5]/50 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleRandomCard}
              title="Random card"
              className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB] transition-colors cursor-pointer"
            >
              <Shuffle size={17} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next card"
              className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] text-[#1E293B] dark:text-[#E5E7EB] hover:border-[#4F46E5]/50 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => markCard("review")}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B]/10 dark:bg-[#FBBF24]/15 border border-[#F59E0B]/30 dark:border-[#FBBF24]/30 text-[#B45309] dark:text-[#FBBF24] text-sm font-semibold hover:bg-[#F59E0B]/20 transition-colors cursor-pointer"
            >
              <RotateCcw size={15} /> Needs Review
            </button>
            <button
              type="button"
              onClick={() => markCard("mastered")}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#2DD4BF] dark:hover:bg-[#14B8A6] text-white dark:text-[#12131A] text-sm font-semibold transition-colors cursor-pointer"
            >
              <CheckCircle2 size={16} /> Mastered
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
