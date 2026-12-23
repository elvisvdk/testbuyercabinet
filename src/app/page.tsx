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
    <main className="min-h-screen bg-slate-100 pb-16">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Заявка покупателя
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
              №{order.number}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-600">{current.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={status} />
            <PaymentBadge status={order.paymentStatus} />
          </div>
        </header>

        {current.action && (
          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
            Требуется действие: {current.action}
          </div>
        )}

        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PayerCard payer={order.payer} />
          </div>
          <div className="flex flex-col rounded-2xl border border-slate-200 shadow-sm bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Итог по подобранным позициям</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              {formatKopecks(order.totalKopecks)}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Подобрано {order.processedCount} из {order.totalCount} позиций. Итог может измениться
              после подбора оставшейся позиции.
            </p>
            <a
              href={order.invoice.url}
              download
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Скачать счёт {order.invoice.number}
            </a>
            <p className="mt-3 text-xs text-amber-700">{order.invoice.note}</p>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Позиции заявки
            </h2>
            <p className="text-sm text-slate-500">
              Подобрано {order.processedCount} из {order.totalCount}
            </p>
          </div>
          <p className="mt-1 text-sm text-slate-600">{order.processingNote}</p>
          <div className="mt-4">
            <OrderItemsTable items={order.items} />
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Этапы обработки
          </h2>
          <StatusTimeline current={status} />
        </section>

        <section className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-900">Демонстрация состояний</h2>
          <p className="mt-1 text-xs text-slate-500">
            Переключатель для проверки интерфейса на разных этапах обработки.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {demoStates.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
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
      </div>
    </main>
  );
}