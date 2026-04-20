import { Dot, NotepadText } from "lucide-react";
import Card from "../../Common/Card";
import type { IOrder } from "../../types/caschierType";

type CardCashisePageProps = {
  order: IOrder;
};

export default function OrderListCard({ order }: CardCashisePageProps) {
  return (
    <Card className="w-65">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-green-100 flex items-center justify-center">
            <NotepadText className="text-green-500" />
          </div>
          <span className="font-semibold text-sm">{order.name}</span>
        </div>
        <span className="text-gray-400 text-xs">#{order.id}</span>
      </div>

      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
        {order.itemsCount} Items
        <Dot size={18} className="text-black" />
        Table {order.table}
      </p>

      <p className="text-xs text-gray-400">Order:</p>
      {order.orderDetail}

      <div>
        {status === "cooking" ? (
          <span className="text-xs px-3 py-1 rounded-full bg-orange-100 text-orange-600">
            Being Cooked
          </span>
        ) : (
          <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-600">
            Delivered
          </span>
        )}
      </div>
    </Card>
  );
}
