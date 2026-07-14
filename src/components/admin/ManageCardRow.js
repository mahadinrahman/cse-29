"use client";

import { deleteCardAction } from "@/actions/cards";
import { Button } from "@/components/ui/Button";
import { Edit, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function ManageCardRow({ card }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${card.name}?`)) {
      return;
    }

    setDeleting(true);
    const result = await deleteCardAction(card.id);

    if (result.success) {
      toast.success("Card deleted successfully");
      router.refresh();
    } else {
      toast.error(result.message || "Failed to delete card");
    }

    setDeleting(false);
  };

  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-slate-200/60 bg-white/60 p-4 shadow-soft backdrop-blur-md transition-all duration-300 hover:shadow-glow dark:border-slate-700/60 dark:bg-slate-900/60 sm:flex-row sm:items-center">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
        <Image
          src={card.imageUrl}
          alt={card.name}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-slate-900 dark:text-white">
          {card.name}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {card.district} · {card.bloodGroup}
        </p>
        <p className="truncate text-sm text-slate-600 dark:text-slate-400">
          {card.phoneNumber}
        </p>
      </div>

      <div className="flex gap-2">
        <Link href={`/admin/manage/${card.id}/edit`}>
          <Button variant="secondary" size="sm">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
        </Link>
        <Button
          variant="danger"
          size="sm"
          onClick={handleDelete}
          loading={deleting}
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>
    </div>
  );
}
