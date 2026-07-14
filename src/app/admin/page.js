import { requireAdmin } from "@/lib/session";
import DashboardShell from "@/components/admin/DashboardShell";
import { Button } from "@/components/ui/Button";
import { CreditCard, PlusCircle, Settings } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Admin Dashboard",
};

export default async function AdminDashboardPage() {
  await requireAdmin();

  const quickActions = [
    {
      href: "/admin/create",
      icon: PlusCircle,
      title: "Create Card",
      description: "Add a new contact card to the directory",
      color: "from-brand-500 to-brand-700",
    },
    {
      href: "/admin/manage",
      icon: CreditCard,
      title: "Manage Cards",
      description: "Edit or delete existing cards",
      color: "from-purple-500 to-purple-700",
    },
    {
      href: "/profile",
      icon: Settings,
      title: "Profile",
      description: "View and manage your account settings",
      color: "from-emerald-500 to-emerald-700",
    },
  ];

  return (
    <DashboardShell
      title="Dashboard Home"
      description="Welcome to your admin dashboard. Manage cards and your profile from here."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {quickActions.map(({ href, icon: Icon, title, description, color }, index) => (
          <Link
            key={href}
            href={href}
            className="group animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="rounded-2xl border border-slate-200/60 bg-white/60 p-6 shadow-soft backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-glow dark:border-slate-700/60 dark:bg-slate-900/60">
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-glow transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200/60 bg-white/60 p-6 shadow-soft backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Quick Start
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Get started by creating your first card or managing existing ones.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/create">
            <Button>
              <PlusCircle className="h-4 w-4" />
              Create New Card
            </Button>
          </Link>
          <Link href="/admin/manage">
            <Button variant="secondary">
              <CreditCard className="h-4 w-4" />
              View All Cards
            </Button>
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}
