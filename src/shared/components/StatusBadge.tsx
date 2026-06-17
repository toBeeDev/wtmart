import { orderStatusLabel } from "@/shared/lib/format";

// 상태별 색상
const TONE: Record<string, string> = {
  pending: "bg-slate-100 text-slate-600",
  paid: "bg-blue-100 text-blue-700",
  preparing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-emerald-100 text-emerald-700",
  confirmed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-slate-200 text-slate-600",
  refunded: "bg-rose-100 text-rose-700",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${TONE[status] ?? "bg-slate-100 text-slate-600"}`}>
      {orderStatusLabel(status)}
    </span>
  );
}
