import { useState } from "react";
import OrderItem from "./OrderItem";
import OrderSummary from "./OrderSummary";
import PaymentMethod from "./PaymentMethod";
import Button from "../../Common/Button";

export default function SidebarRight() {
  const [payment, setPayment] = useState("qris");

  return (
    <div
      className="
       w-87.5 h-screen bg-white border-l p-4 
        flex flex-col justify-between
        fixed top-0 right-0 z-50
      "
    >
      {/* Top */}
      <div>
        <div className="mb-4">
          <h2 className="font-semibold">Avita Desi</h2>
          <p className="text-sm text-gray-400">#0022</p>
        </div>

        <div className="flex flex-col gap-3">
          <OrderItem
            name="Beef Burger"
            price={2.5}
            quantity={1}
            image="https://via.placeholder.com/80"
          />

          <OrderItem
            name="Chicken Burger"
            price={4.25}
            quantity={2}
            image="https://via.placeholder.com/80"
          />
        </div>

        <OrderSummary />

        <PaymentMethod active={payment} setActive={setPayment} />
      </div>

      <Button color="primary"> Place Order</Button>
    </div>
  );
}
