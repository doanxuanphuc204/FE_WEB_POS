type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  color?: "primary" | "danger" | "outline";
  className?: string;
};

export default function Button({
  children,
  onClick,
  type = "button",
  color = "primary",
  className = "",
}: ButtonProps) {
  const baseStyle = "px-4 py-2 rounded-lg text-sm font-medium transition";

  const variants = {
    primary: "bg-orange-500 hover:bg-orange-600 text-white",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    outline: "border border-gray-300 text-gray-600 hover:bg-gray-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[color]} ${className}`}
    >
      {children}
    </button>
  );
}
