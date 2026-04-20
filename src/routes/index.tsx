import { Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import About from "../pages/About";
import CashierPage from "../pages/CashierPage";
import LoginPage from "../pages/LoginPage";
import ForgotPinSuccess from "../components/login/loginright/ForgotPinSuccess";
import ProtectedRoute from "./ProtectedRoute";
import SupplyPage from "../pages/SupplyPage";
import TablePage from "../pages/TablePage";
import ReportPage from "../pages/ReportPage";
import HistoryPage from "../pages/HistoryPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/forgot-pin-success" element={<ForgotPinSuccess />} />

      <Route element={<MainLayout />}>
        <Route path="/about" element={<About />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/cashier" element={<CashierPage />} />
          <Route path="/table" element={<TablePage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/supply" element={<SupplyPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
