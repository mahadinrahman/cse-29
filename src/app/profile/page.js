import { logoutAction } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { getSession, getUserRole } from "@/lib/session";
import { ROLES } from "@/utils/constants";
import { LayoutDashboard, LogOut, Mail, Shield, User } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Profile",
};

export default async function ProfilePage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const role = await getUserRole(session.user.id);
  const user = session.user;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="animate-slide-up rounded-2xl border border-slate-200/60 bg-white/70 p-8 shadow-soft backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/70">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
            <User className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {user.name}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">{user.email}</p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <Mail className="h-5 w-5 text-brand-500" />
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Email
              </p>
              <p className="font-medium text-slate-900 dark:text-white">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <Shield className="h-5 w-5 text-brand-500" />
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Role
              </p>
              <p className="font-medium capitalize text-slate-900 dark:text-white">
                {role || ROLES.USER}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {role === ROLES.ADMIN && (
            <Link href="/admin" className="flex-1">
              <Button variant="outline" className="w-full">
                <LayoutDashboard className="h-4 w-4" />
                Admin Dashboard
              </Button>
            </Link>
          )}
          <form action={logoutAction} className="flex-1">
            <Button variant="danger" className="w-full" type="submit">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
