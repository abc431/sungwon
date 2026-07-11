"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUOTE_STATUSES, type QuoteStatus } from "@/lib/schemas/quote";

interface QuoteStatusSelectProps {
  quoteId: number;
  currentStatus: string;
}

const statusMeta: Record<QuoteStatus, { label: string; color: string }> = {
  pending: { label: "대기", color: "bg-yellow-100 text-yellow-700" },
  processing: { label: "처리중", color: "bg-primary-100 text-primary-700" },
  completed: { label: "완료", color: "bg-green-100 text-green-700" },
  cancelled: { label: "취소", color: "bg-red-100 text-red-700" },
};

const statusOptions = QUOTE_STATUSES.map((value) => ({
  value,
  ...statusMeta[value],
}));

export function QuoteStatusSelect({
  quoteId,
  currentStatus,
}: QuoteStatusSelectProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value;
    if (newStatus === currentStatus) return;

    setIsLoading(true);
    try {
      const response = await fetch(`/api/admin/quotes/${quoteId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      router.refresh();
    } catch (error) {
      console.error("Failed to update status:", error);
      alert("상태 변경에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  }

  const currentOption = statusOptions.find(
    (opt) => opt.value === currentStatus,
  );

  return (
    <select
      value={currentStatus}
      onChange={handleChange}
      disabled={isLoading}
      className={`rounded-full px-3 py-1 text-xs font-medium ${currentOption?.color || "bg-slate-100 text-slate-700"} border-0 focus:ring-2 focus:ring-primary-500 disabled:opacity-50`}
    >
      {statusOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
