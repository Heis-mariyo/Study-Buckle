import type { Metadata } from "next";
import { Newsreader, DM_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Study Buckle — Focused Exam Preparation & Study Companion",
  description:
    "Turn lecture handouts, notes, and past questions into structured study plans, flashcards, and verified tutorial practice.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('study-buckle-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${newsreader.variable} ${dmSans.variable} font-sans antialiased bg-[#F8FAFC] text-[#1E293B] dark:bg-[#12131A] dark:text-[#E5E7EB] transition-colors duration-200`}
      >
        {children}
      </body>
    </html>
  );
}
