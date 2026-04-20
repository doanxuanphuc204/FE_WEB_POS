export default function OrderSummary() {
  return (
    <div className="mt-4 border-t pt-4 text-sm">
      <div className="flex justify-between mb-1">
        <span className="text-gray-400">Sub Total</span>
        <span>$8.99</span>
      </div>

      <div className="flex justify-between mb-1">
        <span className="text-gray-400">Tax (11%)</span>
        <span>$0.99</span>
      </div>

      <div className="flex justify-between font-semibold mt-2">
        <span>Total</span>
        <span>$9.98</span>
      </div>
    </div>
  );
}
