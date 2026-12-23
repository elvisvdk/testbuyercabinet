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
    <ol className="mt-4 space-y-3">
      {steps.map((step) => {
        const config = statusConfig[step];
        const done = currentStep > config.step;
        const active = currentStep === config.step;
        return (
          <li key={step} className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                done
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : active
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "border-slate-300 bg-white text-slate-400"
              }`}
            >
              {done ? "✓" : config.step}
            </span>
            <div>
              <p
                className={`text-sm font-medium ${
                  active ? "text-blue-700" : done ? "text-slate-900" : "text-slate-400"
                }`}
              >
                {config.label}
              </p>
              {(active || done) && (
                <p className="text-xs text-slate-500">{config.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}