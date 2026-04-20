import icon_casher from "@assets/icon_cashier.svg";
import icon_table from "@assets/icon_table.svg";
import icon_history from "@assets/icon_history.svg";
import icon_supply from "@assets/icon_supply.svg";
import icon_report from "@assets/icon_report.svg";
import icon_logout from "@assets/icon_logout.svg";
import icon_maka from "@assets/icon_maka.svg";
import icon_toggle from "@assets/icon_toggle.svg";

import UserDrop from "../../Users/UserDrop";
import MenuItem from "./MenuItem";
import { useNavigate } from "react-router-dom";

type SidebarProps = {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
};

export default function SidebarLeft({ collapsed, setCollapsed }: SidebarProps) {
  const navigate = useNavigate();
  function handleToggle() {
    setCollapsed(true);
  }
  function handleLogout() {
    localStorage.removeItem("isAuth");
    navigate("/");
  }
  return (
    <div
      className={`h-screen bg-white flex flex-col justify-between p-3
      transition-all duration-300
     fixed top-0 left-0 z-50 w-70
      ${collapsed ? "-translate-x-full" : "w-70"}`}
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-md flex items-center justify-center">
                <img src={icon_maka} alt="icon_maka" className="w-5 h-5" />
              </div>
              <h1 className="font-semibold text-lg">Makaryo</h1>
            </div>
          )}

          <button
            onClick={handleToggle}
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
        </div>

        <p className="text-xs text-gray-400">Cashier</p>
        {!collapsed && <UserDrop />}

        <div className="flex flex-col gap-2">
          <MenuItem
            icon={icon_casher}
            label="Cashier"
            to="/cashier"
            collapsed={collapsed}
            onClick={() => setCollapsed(true)}
          />
          <MenuItem
            icon={icon_table}
            label="Table"
            to="/table"
            collapsed={collapsed}
            onClick={() => setCollapsed(true)}
          />
          <MenuItem
            icon={icon_report}
            label="Report"
            to="/report"
            collapsed={collapsed}
            onClick={() => setCollapsed(true)}
          />
          <MenuItem
            icon={icon_history}
            label="History"
            to="/history"
            collapsed={collapsed}
            onClick={() => setCollapsed(true)}
          />
          <MenuItem
            icon={icon_supply}
            label="Supply"
            to="/supply"
            collapsed={collapsed}
            onClick={() => setCollapsed(true)}
          />
        </div>
      </div>

      <button className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition">
        <img src={icon_logout} className="w-5 h-5" />
        {!collapsed && <span onClick={() => handleLogout()}>Log out</span>}
      </button>
    </div>
  );
}
