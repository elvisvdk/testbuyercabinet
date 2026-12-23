"use client";

import { useState } from "react";
import orderDataRaw from "@/data/order.json";
import { OrderData } from "@/lib/types";
import { ProcessingStatus, statusConfig } from "@/lib/status";
import { formatKopecks } from "@/lib/format";
import { StatusBadge } from "@/components/order/StatusBadge";
import { PaymentBadge } from "@/components/order/PaymentBadge";
import { StatusTimeline } from "@/components/order/StatusTimeline";
import { PayerCard } from "@/components/order/PayerCard";
import { OrderItemsTable } from "@/components/order/OrderItemsTable";

const order = orderDataRaw as OrderData;

const demoStates: ProcessingStatus[] = [
  "received",
  "processing",
  "offer_ready",
  "awaiting_payment",
  "paid",
  "shipping",
  "completed",
];

export default function OrderPage() {
  const [status, setStatus] = useState<ProcessingStatus>("offer_ready");
  const current = statusConfig[status];

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-500">Заявка</p>
          <h1 className="text-2xl font-semibold text-slate-900">№{order.number}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={status} />
          <PaymentBadge status={order.paymentStatus} />
        </div>
      </header>

      <p className="mt-4 text-sm text-slate-600">{current.description}</p>
      {current.action && (
        <p className="mt-2 text-sm font-medium text-blue-700">{current.action}</p>
      )}

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PayerCard payer={order.payer} />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Итог по подобранным позициям</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">
            {formatKopecks(order.totalKopecks)}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Подобрано {order.processedCount} из {order.totalCount} позиций. Итог может измениться
            после подбора оставшейся позиции.
          </p>
          <a
            href={order.invoice.url}
            download
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Скачать счёт {order.invoice.number}
          </a>
          <p className="mt-2 text-xs text-amber-600">{order.invoice.note}</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-medium text-slate-900">Позиции заявки</h2>
        <p className="mt-1 text-sm text-slate-500">
          {order.processingNote}
        </p>
        <div className="mt-3">
          <OrderItemsTable items={order.items} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-medium text-slate-900">Этапы обработки</h2>
        <StatusTimeline current={status} />
      </section>

      <section className="mt-10 border-t border-slate-200 pt-6">
        <h2 className="text-sm font-semibold text-slate-900">Демонстрация состояний</h2>
        <p className="mt-1 text-xs text-slate-500">
          Переключатель для проверки того, как меняется интерфейс на разных этапах.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {demoStates.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`rounded-full px-3 py-1 text-sm ${
                status === s
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {statusConfig[s].label}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}