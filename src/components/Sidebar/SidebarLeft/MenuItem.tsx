import { Link, useLocation } from "react-router-dom";

type MenuItemProps = {
  icon: string;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  to: string;
  onClick?: () => void;
};

export default function MenuItem({
  icon,
  label,
  to,
  onClick,
  collapsed = false,
}: MenuItemProps) {
  const location = useLocation();

  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
      ${
        isActive
          ? "bg-orange-500 text-white"
          : "text-gray-400 hover:bg-gray-200"
      }`}
    >
      <img src={icon} className="w-5 h-5" />
      {!collapsed && <span className="font-medium">{label}</span>}
    </Link>
  );
}
