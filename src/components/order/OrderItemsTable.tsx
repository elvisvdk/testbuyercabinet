import { formatKopecks, formatQuantity } from "@/lib/format";
import { OrderItem } from "@/lib/types";

export function OrderItemsTable({ items }: { items: OrderItem[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="border-b border-slate-200 bg-slate-100 text-left text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">№</th>
              <th className="px-4 py-3 font-medium">Позиция заявки</th>
              <th className="px-4 py-3 font-medium">Товар поставщика</th>
              <th className="px-4 py-3 font-medium">Кол-во</th>
              <th className="px-4 py-3 text-right font-medium">Цена</th>
              <th className="px-4 py-3 text-right font-medium">Сумма</th>
              <th className="px-4 py-3 font-medium">Отгрузка</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {items.map((item, index) =>
              item.status === "pending" ? (
                <tr key={item.id} className="bg-amber-50">
                  <td className="px-4 py-4 align-top text-slate-500">{item.id}</td>
                  <td className="px-4 py-4 align-top">
                    <p className="font-medium text-slate-900">{item.clientName}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatQuantity(item.quantity, item.unit)}
                    </p>
                  </td>
                  <td className="px-4 py-4 align-top" colSpan={3}>
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                      Ожидает подбора
                    </span>
                    <p className="mt-1 text-xs text-slate-500">
                      Позиция не включена в счёт и итог
                    </p>
                  </td>
                  <td className="px-4 py-4 align-top text-right text-slate-400">—</td>
                  <td className="px-4 py-4 align-top text-slate-400">—</td>
                </tr>
              ) : (
                <tr
                  key={item.id}
                  className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                >
                  <td className="px-4 py-4 align-top text-slate-500">{item.id}</td>
                  <td className="px-4 py-4 align-top">
                    <p className="font-medium text-slate-900">{item.clientName}</p>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <p className="text-slate-800">{item.supplierName}</p>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      {item.supplierSku}
                    </p>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap text-slate-700">
                    {formatQuantity(item.quantity, item.unit)}
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap text-right text-slate-700">
                    {formatKopecks(item.unitPriceKopecks)}
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap text-right font-medium text-slate-900">
                    {formatKopecks(item.lineTotalKopecks)}
                  </td>
                  <td className="px-4 py-4 align-top text-slate-600">
                    {item.shippingEta ?? "—"}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}