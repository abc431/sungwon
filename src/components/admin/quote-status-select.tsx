"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUOTE_STATUSES } from "@/lib/schemas/quote";
import { STATUS_META } from "@/components/ui/status-badge";
import { toast } from "@/components/ui/toast";

interface QuoteStatusSelectProps {
  quoteId: number;
  currentStatus: string;
}

const statusOptions = QUOTE_STATUSES.map((value) => ({
  value,
  label: STATUS_META[value].label,
  color: STATUS_META[value].className,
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

      toast("상태가 변경되었습니다.");
      router.refresh();
    } catch (error) {
      console.error("Failed to update status:", error);
      toast("상태 변경에 실패했습니다.", "error");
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
