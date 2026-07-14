"use client";

import { logoutAction } from "@/actions/auth";
import { cn } from "@/utils/cn";
import {
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "react";

const sidebarLinks = [
  { href: "/admin", label: "Dashboard Home", icon: LayoutDashboard, exact: true },
  { href: "/admin/create", label: "Create Card", icon: PlusCircle },
  { href: "/admin/manage", label: "Manage Cards", icon: CreditCard },
  { href: "/profile", label: "Profile", icon: User },
];

export default function Sidebar({ onNavigate }) {
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
    });
  };

  const isActive = (href, exact) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <aside className="flex h-full flex-col rounded-2xl border border-slate-200/60 bg-white/60 p-4 shadow-soft backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60">
      <div className="mb-8 px-2">
        <Link
          href="/admin"
          className="flex items-center gap-3"
          onClick={onNavigate}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
            <LayoutDashboard className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Admin Panel
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage your cards
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1">
        {sidebarLinks.map(({ href, label, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300",
              isActive(href, exact)
                ? "bg-brand-600 text-white shadow-glow"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            )}
          >
            <Icon
              className={cn(
                "h-5 w-5 transition-transform duration-300 group-hover:scale-110",
                isActive(href, exact) ? "text-white" : "text-slate-400"
              )}
            />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-4 space-y-1 border-t border-slate-200/60 pt-4 dark:border-slate-700/60">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-all duration-300 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Home className="h-5 w-5" />
          Back to Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isPending}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition-all duration-300 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950/30"
        >
          <LogOut className="h-5 w-5" />
          {isPending ? "Logging out..." : "Logout"}
        </button>
      </div>
    </aside>
  );
}
