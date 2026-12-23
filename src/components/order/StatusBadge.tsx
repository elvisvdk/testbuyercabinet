import { ProcessingStatus, statusConfig } from "@/lib/status";

export function StatusBadge({ status }: { status: ProcessingStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}