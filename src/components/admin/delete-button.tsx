"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "@/components/ui/toast";

interface DeleteButtonProps {
  endpoint: string;
  confirmMessage?: string;
}

export function DeleteButton({
  endpoint,
  confirmMessage = "정말 삭제하시겠습니까?",
}: DeleteButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm(confirmMessage)) return;

    setIsDeleting(true);
    try {
      const response = await fetch(endpoint, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete");
      }

      toast("삭제되었습니다.");
      router.refresh();
    } catch (error) {
      console.error("Failed to delete:", error);
      toast("삭제에 실패했습니다.", "error");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      title="삭제"
      aria-label="삭제"
      aria-busy={isDeleting}
    >
      {isDeleting ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
