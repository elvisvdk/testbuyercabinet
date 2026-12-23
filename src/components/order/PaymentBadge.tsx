import { paymentStatusConfig } from "@/lib/status";

export function PaymentBadge({
  status,
}: {
  status: "unpaid" | "paid" | "partially_paid";
}) {
  const config = paymentStatusConfig[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}