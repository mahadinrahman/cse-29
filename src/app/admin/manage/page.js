import { getCards } from "@/actions/cards";
import DashboardShell from "@/components/admin/DashboardShell";
import ManageCardRow from "@/components/admin/ManageCardRow";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { requireAdmin } from "@/lib/session";
import { CreditCard, PlusCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Manage Cards",
};

export default async function ManageCardsPage() {
  await requireAdmin();

  const cards = await getCards();

  return (
    <DashboardShell
      title="Manage Cards"
      description="View, edit, or delete cards in the directory."
    >
      <div className="mb-6 flex justify-end">
        <Link href="/admin/create">
          <Button>
            <PlusCircle className="h-4 w-4" />
            Create Card
          </Button>
        </Link>
      </div>

      {cards.length === 0 ? (
        <EmptyState
          icon={CreditCard}
          title="No cards yet"
          description="Create your first card to get started with the directory."
          action={
            <Link href="/admin/create">
              <Button>
                <PlusCircle className="h-4 w-4" />
                Create Card
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {cards.map((card) => (
            <ManageCardRow key={card.id} card={card} />
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
