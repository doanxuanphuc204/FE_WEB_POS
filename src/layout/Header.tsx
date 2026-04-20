import icon_toggle from "@assets/icon_toggle.svg";
import Button from "@components/Common/Button";
import Card from "@components/Common/Card";
type HeaderProps = {
  onToggleSidebar?: () => void;
};

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <div className="w-full h-16 bg-white flex items-center justify-between px-4 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="
    w-9 h-9
    flex items-center justify-center
    rounded-xl
    border border-gray-200
    hover:bg-gray-100
    transition
  "
        >
          <img src={icon_toggle} alt="menu" className="w-5 h-5" />
        </button>

        <div className="flex items-center rounded-xl px-3 py-2 w-80  border border-gray-200 ">
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none w-full text-sm "
          />
        </div>
      </div>

      <Button color="danger">Close Order</Button>
    </div>
  );
}
