import { getCards, getDistrictsFromCards } from "@/actions/cards";
import CardFilters from "@/components/cards/CardFilters";
import CardGrid from "@/components/cards/CardGrid";
import { Button } from "@/components/ui/Button";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { getSession, getUserRole } from "@/lib/session";
import { APP_NAME, ROLES } from "@/utils/constants";
import {
  ArrowRight,
  Users,
  MessageSquare,
  Sparkles,
  Compass,
  ArrowDown,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

async function CardsSectionContent({ searchParams }) {
  const params = await searchParams;
  const search = params?.search || "";
  const district = params?.district || "";

  const [cards, districts] = await Promise.all([
    getCards(search, district),
    getDistrictsFromCards(),
  ]);

  return (
    <>
      <CardFilters districts={districts} />
      <div className="mt-8">
        <CardGrid cards={cards} />
      </div>
    </>
  );
}

export default async function HomePage({ searchParams }) {
  const session = await getSession();
  const isLoggedIn = Boolean(session);
  const role = session ? await getUserRole(session.user.id) : null;
  const isAdmin = role === ROLES.ADMIN;

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Hero Section */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-brand-50/80 px-4 py-1.5 text-sm font-medium text-brand-700 backdrop-blur-sm dark:border-brand-800/60 dark:bg-brand-950/50 dark:text-brand-300">
            <Sparkles className="h-4 w-4 text-brand-500 animate-pulse" />
            Connecting Batches, Fostering Bonds
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-brand-600 to-emerald-500 bg-clip-text text-transparent">
             CSE 29
            </span>{" "}
             Community !
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
           Welcome to the official community of the CSE 29th Batch, Islamic University, Bangladesh. We are a group of passionate students committed to learning, innovation, and excellence in Computer Science and Engineering. Together, we grow, collaborate, and prepare to become future leaders in the tech industry.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#directory">
              <Button size="lg" className="shadow-glow">
                Browse Profile Lists
                <ArrowDown className="h-5 w-5 animate-bounce ml-1" />
              </Button>
            </a>

            {!isLoggedIn ? (
              <Link href="/login">
                <Button variant="secondary" size="lg">
                   Sign In
                </Button>
              </Link>
            ) : (
              isAdmin && (
                <Link href="/admin">
                  <Button variant="outline" size="lg">
                    Admin Dashboard
                  </Button>
                </Link>
              )
            )}
          </div>
        </div>

        {/* Feature Highlights */}
        {/* <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Senior Directory",
              description:
                "Detailed contact cards showing senior profile pictures, address, blood group, phone number, and social media accounts.",
            },
            {
              icon: Compass,
              title: "Mentorship & Guidance",
              description:
                "Fostering collaboration by letting juniors reach out to seniors for project collaboration, academic support, and exam guidelines.",
            },
            {
              icon: MessageSquare,
              title: "Bridge the Batch Gap",
              description:
                "Built to cultivate a warm and friendly atmosphere between senior and junior academic cohorts, ensuring strong unity.",
            },
          ].map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="animate-slide-up rounded-2xl border border-slate-200/60 bg-white/60 p-6 shadow-soft backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-glow dark:border-slate-700/60 dark:bg-slate-900/60"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div> */}

        {/* Directory Section */}
        <div id="directory" className="mt-24 pt-8 border-t border-slate-200/60 dark:border-slate-800/60">
          <div className="mb-8 text-center sm:text-left">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Profiles List
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Filter through by entering their names or selecting their home districts.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))}
              </div>
            }
          >
            <CardsSectionContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
