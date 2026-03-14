import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PricingPage from "./pages/PricingPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import EnterprisePage from "./pages/EnterprisePage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import MaterialIntelligencePage from "./pages/material-intelligence/MaterialIntelligencePage";
import DigitalThreadPage from "./pages/digital-thread/DigitalThreadPage";
import AppShell from "./pages/components/AppShell";
import ProtectedRoute from "./pages/components/ProtectedRoute";
import AICopilotSidebar from "./pages/components/AICopilotSidebar";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/material-intelligence" element={<MaterialIntelligencePage />} />
          <Route path="/digital-thread" element={<DigitalThreadPage />} />
          <Route path="/enterprise" element={<EnterprisePage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <AICopilotSidebar />
    </>
  );
}

export default App;
