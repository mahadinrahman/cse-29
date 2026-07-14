import { APP_NAME } from "@/utils/constants";
import { CreditCard, Heart, BookOpen, Users, Compass, Github } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200/60 bg-white/60 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-950/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Column 1: Brand & Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                <CreditCard className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {APP_NAME}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              CSE 29th Batch, Islamic University — a batch driven by passion, innovation, and teamwork. Together we learn, build, and grow into the next generation of technology leaders.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-3 md:pl-12">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Quick Directory
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <Link href="/" className="flex items-center gap-1.5 transition-colors hover:text-brand-600 dark:hover:text-brand-400">
                <Compass className="h-4 w-4 shrink-0 text-slate-400" />
                Home
              </Link>
              <Link href="/cards" className="flex items-center gap-1.5 transition-colors hover:text-brand-600 dark:hover:text-brand-400">
                <Users className="h-4 w-4 shrink-0 text-slate-400" />
                Profile Lists
              </Link>
              <Link href="/profile" className="flex items-center gap-1.5 transition-colors hover:text-brand-600 dark:hover:text-brand-400">
                <BookOpen className="h-4 w-4 shrink-0 text-slate-400" />
                Your Profile
              </Link>
            </div>
          </div>

          {/* Column 3: Department Info */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              CSE Batch 29
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Department of Computer Science & Engineering.<br />
              Islamic University,Bangladesh.<br />
              <span className="italic mt-2 block text-brand-600 dark:text-brand-400 font-medium">
                &quot;Together We Code, Together We Grow&quot;
              </span>
            </p>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 border-t border-slate-200/60 pt-6 dark:border-slate-800/60">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row text-sm text-slate-500 dark:text-slate-400">
            <p>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
            <p>Developed By Mahad Man ,Raktim & Imran</p> 
            <p className="flex items-center gap-1.5">
              Fostering connection with <Heart className="h-4 w-4 text-red-500 fill-red-500 animate-pulse" /> for the CSE 29 family
            </p>
            
            
          </div>
        </div>
      </div>
    </footer>
  );
}
