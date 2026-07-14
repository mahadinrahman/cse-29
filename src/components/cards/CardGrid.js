"use client";

import CardItem from "@/components/cards/CardItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { CreditCard } from "lucide-react";

export default function CardGrid({ cards }) {
  if (!cards || cards.length === 0) {
    return (
      <EmptyState
        icon={CreditCard}
        title="No cards found"
        description="Try adjusting your search or filter criteria to find what you're looking for."
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => (
        <div
          key={card.id}
          className="animate-slide-up"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <CardItem card={card} />
        </div>
      ))}
    </div>
  );
}
