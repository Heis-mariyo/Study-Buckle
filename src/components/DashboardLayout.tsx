"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Library,
  Zap,
  BookOpen,
  Target,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
    { name: "Study Library", icon: Library, href: "/dashboard/library" },
    { name: "Smart Prep", icon: Zap, href: "/dashboard/generate" },
    { name: "Flashcards", icon: BookOpen, href: "/dashboard/decks" },
    { name: "Tutorial Practice", icon: Target, href: "/dashboard/exam" },
  ];

  const isRouteActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname?.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#12131A] text-[#1E293B] dark:text-[#E5E7EB] font-sans selection:bg-[#4F46E5] selection:text-white dark:selection:bg-[#A5B4FC] dark:selection:text-[#12131A]">
      {/* Mobile Header */}
      <div className="lg:hidden flex justify-between items-center px-4 py-3.5 border-b border-[#E2E8F0] dark:border-[#303241] bg-[#FFFFFF] dark:bg-[#1C1E29] sticky top-0 z-30">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-lg bg-[#4F46E5]/10 dark:bg-[#A5B4FC]/10 p-1">
            <Image
              src="/images/logo.png"
              alt="Study Buckle Logo"
              fill
              className="object-contain p-1"
            />
          </div>
          <span className="font-serif font-semibold text-lg text-[#1E293B] dark:text-[#E5E7EB]">
            Study Buckle
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-[#E2E8F0] dark:border-[#303241] text-[#1E293B] dark:text-[#E5E7EB]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="flex min-h-screen lg:h-screen lg:overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-20 bg-[#FFFFFF] dark:bg-[#1C1E29] border-r border-[#E2E8F0] dark:border-[#303241] transition-all duration-200 flex flex-col
          ${isMobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0"}
          ${isSidebarOpen ? "lg:w-64" : "lg:w-20"}`}
        >
          {/* Sidebar Header */}
          <div
            className={`px-5 h-[72px] shrink-0 flex items-center border-b border-[#E2E8F0] dark:border-[#303241] ${
              isSidebarOpen ? "justify-start gap-3" : "justify-center"
            }`}
          >
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-lg bg-[#4F46E5]/10 dark:bg-[#A5B4FC]/10 border border-[#E2E8F0] dark:border-[#303241] shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Study Buckle Logo"
                  fill
                  className="object-contain p-1"
                />
              </div>
              {isSidebarOpen && (
                <span className="font-serif text-xl font-semibold tracking-tight text-[#1E293B] dark:text-[#E5E7EB] whitespace-nowrap">
                  Study Buckle
                </span>
              )}
            </Link>
          </div>

          {/* Navigation Items */}
          <nav className="px-3 py-5 space-y-1.5 flex-1 overflow-y-auto">
            {navItems.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors group relative
                    ${
                      active
                        ? "bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A] font-semibold"
                        : "text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#F1F5F9] dark:hover:bg-[#12131A] hover:text-[#1E293B] dark:hover:text-[#E5E7EB] font-medium"
                    }
                    ${!isSidebarOpen && "justify-center"}
                  `}
                  title={!isSidebarOpen ? item.name : ""}
                >
                  <item.icon size={18} className="shrink-0" />
                  {isSidebarOpen && (
                    <span className="whitespace-nowrap">{item.name}</span>
                  )}

                  {!isSidebarOpen && (
                    <div className="hidden lg:block absolute left-full ml-3 px-2.5 py-1 bg-[#1E293B] dark:bg-[#E5E7EB] text-white dark:text-[#12131A] text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-3 border-t border-[#E2E8F0] dark:border-[#303241] space-y-1">
            <Link
              href="/settings"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                pathname === "/settings"
                  ? "bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A] font-semibold"
                  : "text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#F1F5F9] dark:hover:bg-[#12131A] hover:text-[#1E293B] dark:hover:text-[#E5E7EB]"
              } ${!isSidebarOpen && "justify-center"}`}
              title="Settings"
            >
              <Settings size={18} className="shrink-0" />
              {isSidebarOpen && <span>Settings</span>}
            </Link>
            <Link
              href="/"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#64748B] dark:text-[#9CA3AF] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors ${
                !isSidebarOpen && "justify-center"
              }`}
              title="Log out"
            >
              <LogOut size={18} className="shrink-0" />
              {isSidebarOpen && <span>Log out</span>}
            </Link>
          </div>
        </aside>

        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-10 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto flex flex-col">
          {/* Top Bar */}
          <header className="sticky top-0 z-10 shrink-0 bg-[#F8FAFC]/90 dark:bg-[#12131A]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#303241] px-4 md:px-8 py-4 min-h-[72px] hidden lg:flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 text-[#64748B] dark:text-[#9CA3AF] hover:text-[#1E293B] dark:hover:text-[#E5E7EB] hover:bg-[#F1F5F9] dark:hover:bg-[#1C1E29] rounded-lg transition-colors cursor-pointer"
                title={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
              >
                {isSidebarOpen ? (
                  <PanelLeftClose size={19} />
                ) : (
                  <PanelLeftOpen size={19} />
                )}
              </button>

              <div className="relative w-80 xl:w-96">
                <Search
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#9CA3AF]"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search handouts, flashcards, or questions..."
                  className="w-full bg-[#FFFFFF] dark:bg-[#1C1E29] border border-[#E2E8F0] dark:border-[#303241] rounded-xl py-2 pl-10 pr-4 text-sm text-[#1E293B] dark:text-[#E5E7EB] placeholder-[#64748B] dark:placeholder-[#9CA3AF] focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#A5B4FC] transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ThemeToggle />

              <button
                type="button"
                aria-label="Notifications"
                className="relative p-2 rounded-lg border border-[#E2E8F0] dark:border-[#303241] bg-[#FFFFFF] dark:bg-[#1C1E29] text-[#64748B] dark:text-[#9CA3AF] hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] transition-colors cursor-pointer"
              >
                <Bell size={17} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F59E0B] dark:bg-[#FBBF24] rounded-full" />
              </button>

              <div className="flex items-center gap-3 pl-4 border-l border-[#E2E8F0] dark:border-[#303241]">
                <div className="text-right">
                  <p className="text-sm font-semibold text-[#1E293B] dark:text-[#E5E7EB]">
                    Mario Izunobi
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                    Year 2 • Economics
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#4F46E5] dark:bg-[#A5B4FC] text-white dark:text-[#12131A] flex items-center justify-center font-semibold text-xs">
                  MI
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full flex-1">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
