type OrderItemProps = {
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export default function OrderItem({
  name,
  price,
  quantity,
  image,
}: OrderItemProps) {
  return (
    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl">
      {/* Left */}
      <div className="flex items-center gap-3">
        <img src={image} className="w-14 h-14 rounded-lg object-cover" />
        <div>
          <h3 className="font-medium">{name}</h3>
          <p className="text-sm text-gray-400">${price.toFixed(2)}</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button className="w-7 h-7 rounded bg-gray-200">-</button>
        <span>{quantity}</span>
        <button className="w-7 h-7 rounded bg-gray-200">+</button>
      </div>
    </div>
  );
}
