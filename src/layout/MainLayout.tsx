import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useState } from "react";
import SidebarRight from "../components/Sidebar/SidebarRight/SidebarRight";
import SidebarLeft from "../components/Sidebar/SidebarLeft/SidebarLeft";

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <>
      <Header onToggleSidebar={() => setCollapsed(false)} />

      <div className="fixed top-0 left-0 z-50">
        <SidebarLeft collapsed={collapsed} setCollapsed={setCollapsed} />
        {!collapsed && <div className="fixed inset-0 bg-black/30 z-40" />}
      </div>
      {/* <SidebarRight /> */}
      <div className="">
        <Outlet />
      </div>

      <Footer />
    </>
  );
}
