import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useCompanySession } from "@/hooks/useCompanySession";
import AppLayout from "./components/layout/AppLayout";
import AuthLanding from "./pages/auth/AuthLanding";
import Login from "./pages/auth/Login";
import Index from "./pages/core/Index";
import Leads from "./pages/farm/Leads";
import Farmers from "./pages/farm/Farmers";
import HarvestPlanning from "./pages/harvest/HarvestPlanning";
import NotFound from "./pages/core/NotFound";
import Inventory from "./pages/inventory/Inventory";
import InventoryIndent from "./pages/inventory/InventoryIndent";
import CultivationMaster from "./pages/operations/CultivationMaster";
import CultivationPlan from "./pages/operations/CultivationPlan";
import CreateCultivationPlan from "./pages/operations/CreateCultivationPlan";
import CultivationCalendar from "./pages/operations/CultivationCalendar";
import HarvestOrders from "./pages/harvest/HarvestOrders";
import HarvestCards from "./pages/harvest/HarvestCards";
import StaffOnboarding from "./pages/hrms/StaffOnboarding";
import LogisticsManagement from "./pages/logistics/LogisticsManagement";
import AdminRequestPage from "./pages/procurement/AdminRequestPage";
import Blocks from "./pages/farm/Blocks";
import TasksBeta from "./pages/farm/TasksBeta";
import VehicleManagement from "./pages/logistics/VehicleManagement";
import WeighmentQC from "./pages/harvest/WeighmentQC";
import RentalRateCard from "./pages/rentals/RentalRateCard";
import RentalDirectory from "./pages/rentals/RentalDirectory";
import ServiceRequest from "./pages/rentals/ServiceRequest";
import FleetChart from "./pages/logistics/FleetChart";
import KhasraFinder from "./pages/tools/KhasraFinder";
import FieldMonitoring from "./pages/operations/FieldMonitoring";
import FieldVisit from "./pages/operations/FieldVisit";
import LandAcquisition from "./pages/farm/LandAcquisition";
import AdminOpsIndent from "./pages/procurement/AdminOpsIndent";
import FinanceAdminOpsIndent from "./pages/procurement/FinanceAdminOpsIndent";
import PurchaseRequisition from "./pages/procurement/PurchaseRequisition";
import VendorDirectory from "./pages/procurement/VendorDirectory";
import QuotationComparative from "./pages/procurement/QuotationComparative";
import HOInbox from "./pages/procurement/HOInbox";
import HO from "./pages/procurement/HO";
import PurchaseFlow from "./pages/procurement/PurchaseFlow";
import GRNModule from "./pages/procurement/GRNModule";

import AccessChoicePage from "./pages/entry/AccessChoicePage";
import LocalLoginPage from "./pages/login/LoginPage";
import CreateProjectPage from "./pages/create-project/CreateProjectPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import OnboardingPage from "./pages/onboarding/OnboardingPage";
import AssetsPage from "./pages/assets/AssetsPage";
import ReportsPage from "./pages/reports/ReportsPage";
import OpexPage from "./pages/opex/OpexPage";
import SettingsPage from "./pages/settings/SettingsPage";
import HrmsPage from "./pages/hrms/HrmsPage";
import LiveTrackingPage from "./pages/operations/LiveTrackingPage";
import LandClusterPage from "./pages/operations/LandClusterPage";
import FarmerPipelinePage from "./pages/operations/FarmerPipelinePage";
import CollectionPlanningPage from "./pages/operations/CollectionPlanningPage";

import FleetChartLegacy from "./pages/legacy/FleetChart";
import LogisticsManagementLegacy from "./pages/legacy/LogisticsManagement";
import VehicleManagementLegacy from "./pages/legacy/VehicleManagement";
import DashboardPageLegacy from "./pages/legacy/DashboardPage";

const queryClient = new QueryClient();

const CompanyAccessChoiceRoute = () => {
  const { company, ready } = useCompanySession();
  if (!ready) return <div className="min-h-screen bg-gray-50" />;
  return <AccessChoicePage hasCompany={Boolean(company)} />;
};

const CompanyLocalLoginRoute = () => {
  const { company, ready, loginToDashboard } = useCompanySession();
  if (!ready) return <div className="min-h-screen bg-gray-50" />;
  return <LocalLoginPage hasCompany={Boolean(company)} onLogin={loginToDashboard} />;
};

const CompanyOnboardingRoute = () => {
  const { ready, completeOnboarding } = useCompanySession();
  if (!ready) return <div className="min-h-screen bg-gray-50" />;
  return <OnboardingPage onCompleteOnboarding={completeOnboarding} />;
};

const CompanyCreateProjectRoute = () => {
  const { company, ready, activateProjectSession } = useCompanySession();
  if (!ready) return <div className="min-h-screen bg-gray-50" />;
  return <CreateProjectPage company={company} onSelectProject={activateProjectSession} />;
};

const CompanyDashboardRoute = () => {
  const { company, ready, resetCompany } = useCompanySession();
  if (!ready) return <div className="min-h-screen bg-gray-50" />;
  if (!company) return <Navigate to="/entry" replace />;
  return (
    <AppLayout>
      <DashboardPage company={company} onReset={resetCompany} />
    </AppLayout>
  );
};

const CompanyDashboardLegacyRoute = () => {
  const { company, ready } = useCompanySession();
  if (!ready) return <div className="min-h-screen bg-gray-50" />;
  if (!company) return <Navigate to="/entry" replace />;
  return (
    <AppLayout>
      <DashboardPageLegacy company={company} />
    </AppLayout>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<AuthLanding />} />
          <Route path="/index" element={<Index />} />

          {/* Entry / Local-session flow pages */}
          <Route path="/entry" element={<CompanyAccessChoiceRoute />} />
          <Route path="/onboarding" element={<CompanyOnboardingRoute />} />
          <Route path="/create-project" element={<CompanyCreateProjectRoute />} />
          <Route path="/dashboard-login" element={<CompanyLocalLoginRoute />} />
          <Route path="/dashboard" element={<CompanyDashboardRoute />} />
          
          <Route path="/leads" element={<AppLayout><Leads /></AppLayout>} />
          <Route path="/tasks-beta" element={<AppLayout><TasksBeta /></AppLayout>} />
          <Route path="/farmers" element={<AppLayout><Farmers /></AppLayout>} />
          <Route path="/land-acquisition" element={<AppLayout><LandAcquisition /></AppLayout>} />
          <Route path="/grn" element={<AppLayout><GRNModule /></AppLayout>} />
          
          {/* Operations */}
          <Route path="/cultivation-calendar" element={<AppLayout><CultivationCalendar /></AppLayout>} />
          <Route path="/cultivation-master/*" element={<AppLayout><CultivationMaster /></AppLayout>} />
          <Route path="/cultivation-plan" element={<AppLayout><CultivationPlan /></AppLayout>} />
          <Route path="/cultivation-plan/create" element={<AppLayout><CreateCultivationPlan /></AppLayout>} />
          <Route path="/field-monitoring" element={<AppLayout><FieldMonitoring /></AppLayout>} />

          {/* Harvest & Weighment */}
          <Route path="/harvest-planning" element={<AppLayout><HarvestPlanning /></AppLayout>} />
          <Route path="/harvest-orders" element={<AppLayout><HarvestOrders /></AppLayout>} />
          <Route path="/harvest-cards" element={<AppLayout><HarvestCards /></AppLayout>} />
          <Route path="/weighment" element={<AppLayout><WeighmentQC /></AppLayout>} />

          {/* Management */}
          <Route path="/inventory" element={<AppLayout><Inventory /></AppLayout>} />
          <Route path="/inventory-indents" element={<AppLayout><InventoryIndent /></AppLayout>} />
          <Route path="/admin-ops-indents" element={<AppLayout><AdminOpsIndent /></AppLayout>} />
          <Route path="/finance-admin-ops-indents" element={<AppLayout><FinanceAdminOpsIndent /></AppLayout>} />
          <Route
            path="/purchase-requisition"
            element={
              <AppLayout>
                <PurchaseRequisition />
              </AppLayout>
            }
          />
          <Route
            path="/vendor-directory"
            element={
              <AppLayout>
                <VendorDirectory />
              </AppLayout>
            }
          />
          <Route path="/logistics" element={<AppLayout><LogisticsManagement /></AppLayout>} />
          <Route path="/admin-request" element={<AppLayout><AdminRequestPage /></AppLayout>} /> {/* [NEW ROUTE] */}
          <Route path="/resource-management" element={<AppLayout><FleetChart /></AppLayout>} />
          <Route path="/vehicle-management" element={<AppLayout><VehicleManagement /></AppLayout>} />
          <Route path="/fleet-chart" element={<AppLayout><FleetChart /></AppLayout>} />
          <Route path="/staff-onboarding" element={<AppLayout><StaffOnboarding /></AppLayout>} />
          <Route path="/field-visit" element={<AppLayout><FieldVisit /></AppLayout>} />
          
          {/* Blocks */}
          <Route path="/blocks" element={<AppLayout><Blocks /></AppLayout>} />

          {/* Lease & Asset Management */}
          <Route path="/rental-rate-card" element={<AppLayout><RentalRateCard /></AppLayout>} />
          <Route path="/rental-directory" element={<AppLayout><RentalDirectory /></AppLayout>} />
          <Route path="/assets" element={<AppLayout><AssetsPage /></AppLayout>} />
          <Route path="/service-requests" element={<AppLayout><ServiceRequest /></AppLayout>} />

          {/* Operations (additional) */}
          <Route path="/operations/live-tracking" element={<AppLayout><LiveTrackingPage /></AppLayout>} />
          <Route path="/operations/land-clusters" element={<AppLayout><LandClusterPage /></AppLayout>} />
          <Route path="/operations/farmer-pipeline" element={<AppLayout><FarmerPipelinePage /></AppLayout>} />
          <Route path="/operations/collection-planning" element={<AppLayout><CollectionPlanningPage /></AppLayout>} />

          {/* Admin / Finance (additional) */}
          <Route path="/reports" element={<AppLayout><ReportsPage /></AppLayout>} />
          <Route path="/opex" element={<AppLayout><OpexPage /></AppLayout>} />
          <Route path="/settings" element={<AppLayout><SettingsPage /></AppLayout>} />
          <Route path="/hrms" element={<AppLayout><HrmsPage /></AppLayout>} />

          {/* Tools (not in sidebar nav) */}
          <Route path="/tools/khasra_records" element={<KhasraFinder />} />
          <Route path="/khasra-finder" element={<Navigate to="/tools/khasra_records" replace />} />

          {/* Legacy top-level page files (kept visible) */}
          <Route path="/legacy/logistics" element={<AppLayout><LogisticsManagementLegacy /></AppLayout>} />
          <Route path="/legacy/vehicle-management" element={<AppLayout><VehicleManagementLegacy /></AppLayout>} />
          <Route path="/legacy/fleet-chart" element={<AppLayout><FleetChartLegacy /></AppLayout>} />
          <Route path="/legacy/dashboard" element={<CompanyDashboardLegacyRoute />} />

          <Route
            path="/purchase-requisition/:indentId/quotation"
            element={
              <AppLayout>
                <QuotationComparative />
              </AppLayout>
            }
          />

          {/* HO Routes */}
          <Route
            path="/ho"
            element={
              <AppLayout>
                <HOInbox />
              </AppLayout>
            }
          />
          <Route
            path="/ho/:indentId"
            element={
              <AppLayout>
                <HO />
              </AppLayout>
            }
          />
          <Route
            path="/purchase-flow"
            element={
              <AppLayout>
                <PurchaseFlow />
              </AppLayout>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;