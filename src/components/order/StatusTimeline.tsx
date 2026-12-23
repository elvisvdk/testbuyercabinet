import { ProcessingStatus, statusConfig } from "@/lib/status";

const steps: ProcessingStatus[] = [
  "received",
  "processing",
  "offer_ready",
  "awaiting_payment",
  "paid",
  "shipping",
  "completed",
];

export function StatusTimeline({ current }: { current: ProcessingStatus }) {
  const currentStep = statusConfig[current].step;

  return (
    <ol className="relative mt-4 space-y-6 border-l border-slate-200 pl-6">
      {steps.map((step) => {
        const config = statusConfig[step];
        const done = currentStep > config.step;
        const active = currentStep === config.step;
        return (
          <li key={step} className="relative">
            <span
              className={`absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border-2 text-[10px] font-semibold ${
                done
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-300 bg-white text-slate-400"
              }`}
            >
              {done ? "✓" : config.step}
            </span>
            <p
              className={`text-sm font-medium ${
                active ? "text-blue-700" : done ? "text-slate-900" : "text-slate-400"
              }`}
            >
              {config.label}
            </p>
            {(active || done) && (
              <p className="mt-0.5 text-xs text-slate-500">{config.description}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}