import { cn } from "@/lib/utils";
import type { QuoteStatus } from "@/lib/schemas/quote";

export const STATUS_META: Record<
  QuoteStatus,
  { label: string; className: string }
> = {
  pending: { label: "대기", className: "bg-yellow-100 text-yellow-700" },
  processing: { label: "처리중", className: "bg-primary-100 text-primary-700" },
  completed: { label: "완료", className: "bg-green-100 text-green-700" },
  cancelled: { label: "취소", className: "bg-red-100 text-red-700" },
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const meta = STATUS_META[status as QuoteStatus] ?? {
    label: status,
    className: "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-1 text-xs font-medium",
        meta.className,
        className,
      )}
    >
      {meta.label}
    </span>
  );
}
