import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/hooks/useAuth";
import { CartProvider } from "@/contexts/CartContext";
import AIChatbot from "./components/AIChatbot";
import CartDrawer from "./components/CartDrawer";
import OfflineIndicator from "./components/OfflineIndicator";
import { useOfflineSync } from "./hooks/useOfflineSync";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import CardMachines from "./pages/CardMachines";
import OnlinePayments from "./pages/OnlinePayments";
import Capital from "./pages/Capital";
import Pricing from "./pages/Pricing";
import Products from "./pages/Products";
import BusinessType from "./pages/BusinessType";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Software from "./pages/Software";
import Auth from "./pages/Auth";
import KYC from "./pages/KYC";
import NotFound from "./pages/NotFound";
import BusinessSetup from "./pages/BusinessSetup";
import PaymentLinkPage from "./pages/PaymentLinkPage";
import { PrivacyPolicy, TermsOfService, CookiePolicy } from "./pages/Legal";

// Dashboard pages
import DashboardHome from "./pages/dashboard/DashboardHome";
import Sales from "./pages/dashboard/Sales";
import DashboardProducts from "./pages/dashboard/Products";
import DashboardSoftwareProducts from "./pages/dashboard/SoftwareProducts";
import Customers from "./pages/dashboard/Customers";
import Payouts from "./pages/dashboard/Payouts";
import Reports from "./pages/dashboard/Reports";
import Devices from "./pages/dashboard/Devices";
import Staff from "./pages/dashboard/Staff";
import Settings from "./pages/dashboard/Settings";
import Transport from "./pages/dashboard/Transport";
import Support from "./pages/dashboard/Support";

// Admin pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminKYC from "./pages/admin/AdminKYC";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminAML from "./pages/admin/AdminAML";
import AdminTickets from "./pages/admin/AdminTickets";
import AdminFAQs from "./pages/admin/AdminFAQs";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminTeam from "./pages/admin/AdminTeam";
import AdminLiveChat from "./pages/admin/AdminLiveChat";
import AdminLoans from "./pages/admin/AdminLoans";

const queryClient = new QueryClient();

const AppContent = () => {
  const { online, pendingCount } = useOfflineSync();

  return (
    <>
      <OfflineIndicator online={online} pendingCount={pendingCount} />
      <AIChatbot />
      <CartDrawer />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/card-machines" element={<CardMachines />} />
      <Route path="/online-payments" element={<OnlinePayments />} />
      <Route path="/capital" element={<Capital />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/physical-products" element={<Products />} />
      <Route path="/software-products" element={<Software />} />
      <Route path="/products" element={<Navigate to="/physical-products" replace />} />
      <Route path="/software" element={<Navigate to="/software-products" replace />} />
      <Route path="/business-type" element={<BusinessType />} />
      <Route path="/about" element={<About />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsOfService />} />
      <Route path="/cookies" element={<CookiePolicy />} />

      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/signup" element={<Auth mode="signup" />} />
      <Route path="/kyc" element={<KYC />} />
      <Route path="/business-setup" element={<BusinessSetup />} />
      <Route path="/pay/:id" element={<PaymentLinkPage />} />
      
      {/* Dashboard routes — all protected: requires auth + KYC approved + business setup */}
      <Route path="/dashboard" element={<ProtectedRoute><Sales /></ProtectedRoute>} />
      <Route path="/dashboard/hub" element={<ProtectedRoute><DashboardHome /></ProtectedRoute>} />
      <Route path="/dashboard/sales" element={<ProtectedRoute><Sales /></ProtectedRoute>} />
      <Route path="/dashboard/products" element={<ProtectedRoute><DashboardProducts /></ProtectedRoute>} />
      <Route path="/dashboard/software-products" element={<ProtectedRoute><DashboardSoftwareProducts /></ProtectedRoute>} />
      <Route path="/dashboard/customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
      <Route path="/dashboard/payouts" element={<ProtectedRoute><Payouts /></ProtectedRoute>} />
      <Route path="/dashboard/payout-history" element={<ProtectedRoute><Payouts /></ProtectedRoute>} />
      <Route path="/dashboard/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/dashboard/devices" element={<ProtectedRoute><Devices /></ProtectedRoute>} />
      <Route path="/dashboard/staff" element={<ProtectedRoute><Staff /></ProtectedRoute>} />
      <Route path="/dashboard/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/dashboard/transport" element={<ProtectedRoute><Transport /></ProtectedRoute>} />
      <Route path="/dashboard/support" element={<ProtectedRoute><Support /></ProtectedRoute>} />
      
      {/* Admin routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/kyc" element={<AdminKYC />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/team" element={<AdminTeam />} />
      <Route path="/admin/aml" element={<AdminAML />} />
      <Route path="/admin/tickets" element={<AdminTickets />} />
      <Route path="/admin/live-chat" element={<AdminLiveChat />} />
      <Route path="/admin/faqs" element={<AdminFAQs />} />
      <Route path="/admin/notifications" element={<AdminNotifications />} />
      <Route path="/admin/analytics" element={<AdminAnalytics />} />
      <Route path="/admin/loans" element={<AdminLoans />} />
      
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <CartProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
      </CartProvider>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
