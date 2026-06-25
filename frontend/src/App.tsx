import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { DashboardPage } from "@/pages/DashboardPage";
import { HousesPage } from "@/pages/HousesPage";
import { LeasesPage } from "@/pages/LeasesPage";
import { LoginPage } from "@/pages/LoginPage";
import { StatsPage } from "@/pages/StatsPage";
import { SubsidiesPage } from "@/pages/SubsidiesPage";
import { useAppStore } from "@/store/useAppStore";

function ProtectedRoute() {
  const currentUser = useAppStore((state) => state.currentUser);
  return currentUser ? <Layout /> : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/houses" element={<HousesPage />} />
          <Route path="/leases" element={<LeasesPage />} />
          <Route path="/subsidies" element={<SubsidiesPage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
