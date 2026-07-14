import { requireAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }) {
  await requireAdmin();

  return children;
}
