import { getCards, getDistrictsFromCards } from "@/actions/cards";
import CardFilters from "@/components/cards/CardFilters";
import CardGrid from "@/components/cards/CardGrid";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/ui/Skeleton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cards",
};

async function CardsContent({ searchParams }) {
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
      <CardGrid cards={cards} />
    </>
  );
}

export default async function CardsPage({ searchParams }) {
  return (

    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Profile Lists
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Search and filter through available profile lists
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
        <CardsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
