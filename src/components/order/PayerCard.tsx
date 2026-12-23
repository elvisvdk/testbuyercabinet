import { Payer } from "@/lib/types";

export function PayerCard({ payer }: { payer: Payer }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">Плательщик</h2>
        {payer.isFictional && (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            Учебные данные
          </span>
        )}
      </div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-slate-500">Организация</dt>
          <dd className="mt-0.5 font-medium text-slate-900">{payer.name}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Email</dt>
          <dd className="mt-0.5 text-slate-900">{payer.email}</dd>
        </div>
        <div>
          <dt className="text-slate-500">ИНН</dt>
          <dd className="mt-0.5 font-mono text-slate-900">{payer.inn}</dd>
        </div>
        <div>
          <dt className="text-slate-500">КПП</dt>
          <dd className="mt-0.5 font-mono text-slate-900">{payer.kpp}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-slate-500">Адрес</dt>
          <dd className="mt-0.5 text-slate-900">{payer.address}</dd>
        </div>
      </dl>
      {payer.isFictional && (
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {payer.note}
        </p>
      )}
    </div>
  );
}