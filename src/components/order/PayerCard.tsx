import { Payer } from "@/lib/types";

export function PayerCard({ payer }: { payer: Payer }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-sm font-semibold text-slate-900">Плательщик</h2>
      <dl className="mt-3 space-y-1 text-sm">
        <div className="flex gap-2">
          <dt className="text-slate-500">Организация:</dt>
          <dd className="text-slate-900">{payer.name}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-slate-500">ИНН:</dt>
          <dd className="text-slate-900">{payer.inn}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-slate-500">КПП:</dt>
          <dd className="text-slate-900">{payer.kpp}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-slate-500">Адрес:</dt>
          <dd className="text-slate-900">{payer.address}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-slate-500">Email:</dt>
          <dd className="text-slate-900">{payer.email}</dd>
        </div>
      </dl>
      {payer.isFictional && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
          {payer.note}
        </p>
      )}
    </div>
  );
}