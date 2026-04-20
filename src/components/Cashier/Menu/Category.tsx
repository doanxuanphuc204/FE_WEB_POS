import Card from "../../Common/Card";

type CategoryProps = {
  id?: number;
  name: string;
  itemsCount: number;
  isActive: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
};
export default function Category({
  name,
  itemsCount,
  isActive,
  icon,
  onClick,
}: CategoryProps) {
  return (
    <Card
      onClick={onClick}
      className={`
        flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer
        border transition-all duration-200
        ${
          isActive
            ? "border-orange-500 bg-orange-50 shadow-sm"
            : "border-gray-200 bg-white hover:border-orange-300"
        }
      `}
    >
      <div
        className={`
          flex items-center justify-center w-10 h-10 rounded-full
          ${isActive ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-500"}
        `}
      >
        {icon}
      </div>

      <div>
        <p
          className={`
            font-semibold
            ${isActive ? "text-orange-500" : "text-gray-700"}
          `}
        >
          {name}
        </p>
        <p className="text-sm text-gray-400">({itemsCount} items)</p>
      </div>
    </Card>
  );
}
