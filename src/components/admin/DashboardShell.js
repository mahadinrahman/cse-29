"use client";

import Sidebar from "@/components/admin/Sidebar";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function DashboardShell({ children, title, description }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-slate-200/60 bg-white/70 px-4 py-2 text-sm font-medium backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-900/70"
          >
            <Menu className="h-4 w-4" />
            Menu
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <Sidebar />
            </div>
          </div>

          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
                onClick={() => setSidebarOpen(false)}
              />
              <div className="absolute left-0 top-0 h-full w-72 animate-slide-in-left p-4">
                <div className="relative h-full">
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="absolute -right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md dark:bg-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <Sidebar onNavigate={() => setSidebarOpen(false)} />
                </div>
              </div>
            </div>
          )}

          <main className="animate-fade-in">
            {(title || description) && (
              <div className="mb-8">
                {title && (
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {title}
                  </h1>
                )}
                {description && (
                  <p className="mt-2 text-slate-600 dark:text-slate-400">
                    {description}
                  </p>
                )}
              </div>
            )}
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
