type PaymentMethodProps = {
  active: string;
  setActive: (value: string) => void;
};

export default function PaymentMethod({
  active,
  setActive,
}: PaymentMethodProps) {
  const methods = ["card", "cash", "qris"];

  return (
    <div className="mt-4">
      <h3 className="font-medium mb-2">Payment Method</h3>

      <div className="flex gap-2">
        {methods.map((m) => (
          <button
            key={m}
            onClick={() => setActive(m)}
            className={`
              flex-1 p-3 rounded-xl border
              ${active === m ? "border-orange-500" : "border-gray-200"}
            `}
          >
            {m.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
