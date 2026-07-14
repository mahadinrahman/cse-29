import { getCardById } from "@/actions/cards";
import DashboardShell from "@/components/admin/DashboardShell";
import CardForm from "@/components/admin/CardForm";
import { requireAdmin } from "@/lib/session";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Edit Card",
};

export default async function EditCardPage({ params }) {
  await requireAdmin();

  const { id } = await params;
  const card = await getCardById(id);

  if (!card) {
    notFound();
  }

  return (
    <DashboardShell
      title="Edit Card"
      description={`Update details for ${card.name}`}
    >
      <CardForm mode="edit" card={card} />
    </DashboardShell>
  );
}
