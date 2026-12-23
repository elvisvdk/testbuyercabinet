export type ProcessingStatus =
  | "received"
  | "processing"
  | "offer_ready"
  | "awaiting_payment"
  | "paid"
  | "shipping"
  | "completed"
  | "cancelled"
  | "clarification";

export interface StatusConfig {
  label: string;
  description: string;
  action: string | null;
  className: string;
  step: number;
}

export const statusConfig: Record<ProcessingStatus, StatusConfig> = {
  received: {
    label: "Заявка получена",
    description: "Компания получила вашу заявку и передала её в обработку.",
    action: null,
    className: "bg-slate-100 text-slate-700",
    step: 1,
  },
  processing: {
    label: "Идёт подбор товаров",
    description: "Сотрудники подбирают товары поставщиков по позициям заявки.",
    action: null,
    className: "bg-amber-100 text-amber-700",
    step: 2,
  },
  offer_ready: {
    label: "Предложение готово",
    description: "9 из 10 позиций подобраны. Проверьте предложение и скачайте счёт.",
    action: "Проверить предложение и скачать счёт",
    className: "bg-blue-100 text-blue-700",
    step: 3,
  },
  awaiting_payment: {
    label: "Ожидает оплаты",
    description: "Счёт выставлен. После оплаты мы перейдём к отгрузке.",
    action: "Оплатить по счёту",
    className: "bg-violet-100 text-violet-700",
    step: 4,
  },
  paid: {
    label: "Оплачено",
    description: "Оплата подтверждена. Готовим товар к отгрузке.",
    action: null,
    className: "bg-emerald-100 text-emerald-700",
    step: 5,
  },
  shipping: {
    label: "Отгрузка",
    description: "Товар готовится к отгрузке или уже передан в доставку.",
    action: null,
    className: "bg-cyan-100 text-cyan-700",
    step: 6,
  },
  completed: {
    label: "Завершено",
    description: "Заявка выполнена и закрыта.",
    action: null,
    className: "bg-slate-200 text-slate-800",
    step: 7,
  },
  cancelled: {
    label: "Отменена",
    description: "Заявка отменена.",
    action: null,
    className: "bg-red-100 text-red-700",
    step: 0,
  },
  clarification: {
    label: "Нужно уточнение",
    description: "Требуется уточнение по позициям заявки.",
    action: "Ответить на уточнение",
    className: "bg-orange-100 text-orange-700",
    step: 0,
  },
};

export const paymentStatusConfig: Record<
  OrderDataPaymentStatus,
  { label: string; className: string }
> = {
  unpaid: { label: "Не оплачено", className: "bg-red-100 text-red-700" },
  paid: { label: "Оплачено", className: "bg-emerald-100 text-emerald-700" },
  partially_paid: { label: "Частично оплачено", className: "bg-amber-100 text-amber-700" },
};

type OrderDataPaymentStatus = "unpaid" | "paid" | "partially_paid";