"use client";

import { Input, Select } from "@/components/ui/Input";
import { useDebounce } from "@/hooks/useDebounce";
import { Search } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

export default function CardFilters({ districts = [] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [district, setDistrict] = useState(searchParams.get("district") || "");
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    const params = new URLSearchParams();

    if (debouncedSearch) {
      params.set("search", debouncedSearch);
    }

    if (district) {
      params.set("district", district);
    }

    const query = params.toString();
    const newUrl = query ? `${pathname}?${query}` : pathname;

    startTransition(() => {
      router.replace(newUrl);
    });
  }, [debouncedSearch, district, router, pathname]);

  return (
    <div
      className={`mb-8 rounded-2xl border border-slate-200/60 bg-white/60 p-4 shadow-soft backdrop-blur-xl transition-opacity dark:border-slate-700/60 dark:bg-slate-900/60 sm:p-6 ${
        isPending ? "opacity-70" : ""
      }`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search by name..."
            value={search}
            className="pl-10"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select value={district} onChange={(e) => setDistrict(e.target.value)}>
          <option value="">All Districts</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
