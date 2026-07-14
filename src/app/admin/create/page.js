import DashboardShell from "@/components/admin/DashboardShell";
import CardForm from "@/components/admin/CardForm";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Create Card",
};

export default async function CreateCardPage() {
  await requireAdmin();

  return (
    <DashboardShell
      title="Create Card"
      description="Add a new contact card to the directory with image and details."
    >
      <CardForm mode="create" />
    </DashboardShell>
  );
}
