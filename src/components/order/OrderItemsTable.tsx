import { formatKopecks, formatQuantity } from "@/lib/format";
import { OrderItem } from "@/lib/types";

export function OrderItemsTable({ items }: { items: OrderItem[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[720px] text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">№</th>
            <th className="px-4 py-3">Позиция заявки</th>
            <th className="px-4 py-3">Товар поставщика</th>
            <th className="px-4 py-3">Кол-во</th>
            <th className="px-4 py-3">Цена</th>
            <th className="px-4 py-3">Сумма</th>
            <th className="px-4 py-3">Отгрузка</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((item) => (
            <tr key={item.id} className={item.status === "pending" ? "bg-slate-50" : ""}>
              <td className="px-4 py-3 text-slate-500">{item.id}</td>
              <td className="px-4 py-3 font-medium text-slate-900">{item.clientName}</td>
              <td className="px-4 py-3 text-slate-700">
                {item.status === "pending" ? (
                  <span className="italic text-slate-400">Ожидает подбора</span>
                ) : (
                  <div>
                    <p>{item.supplierName}</p>
                    <p className="mt-0.5 text-xs text-slate-400">SKU: {item.supplierSku}</p>
                  </div>
                )}
              </td>
              <td className="px-4 py-3 text-slate-700">
                {formatQuantity(item.quantity, item.unit)}
              </td>
              <td className="px-4 py-3 text-slate-700">
                {formatKopecks(item.unitPriceKopecks)}
              </td>
              <td className="px-4 py-3 font-medium text-slate-900">
                {formatKopecks(item.lineTotalKopecks)}
              </td>
              <td className="px-4 py-3 text-slate-500">
                {item.shippingEta ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}