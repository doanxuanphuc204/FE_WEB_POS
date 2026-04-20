import Card from "../../Common/Card";

type ProductCardProps = {
  image: string;
  name: string;
  category: string;
  price: number;
  onClick?: () => void;
};

export default function CardMenu({
  image,
  name,
  category,
  price,
  onClick,
}: ProductCardProps) {
  return (
    <Card
      onClick={onClick}
      className="w-[220px] border border-gray-200 cursor-pointer hover:shadow-md !p-2"
    >
      <div className="bg-gray-100 rounded-xl flex items-center justify-center h-[140px]  ">
        <img src={image} alt={name} className="h-[100px] object-contain" />
      </div>

      <div className="mt-3">
        <h3 className="text-sm font-medium text-gray-800">{name}</h3>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs px-2 py-1 bg-orange-100 text-orange-500 rounded-md">
            {category}
          </span>

          <span className="text-sm font-medium text-gray-700">
            ${price.toFixed(2)}
          </span>
        </div>
      </div>
    </Card>
  );
}
