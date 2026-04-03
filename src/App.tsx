import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider } from "@/contexts/AuthContext";
import { DataProvider } from "@/contexts/DataContext";

import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";

/* Homepage */
import Index from "@/pages/Index";
import "leaflet/dist/leaflet.css";

/* Auth pages */
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Profile from "@/pages/Profile";

/* Customer pages */
import CustomerDashboard from "@/pages/customer/CustomerDashboard";
import MyBattery from "@/pages/customer/MyBattery";
import LocationPage from "@/pages/customer/LocationPage";
import NearbyStations from "@/pages/customer/NearbyStations";
import StationRoute from "./pages/customer/StationRoute";
import SwapHistory from "@/pages/customer/SwapHistory";
import CustomerBilling from "@/pages/customer/CustomerBilling";
import Notifications from "@/pages/customer/Notifications";

/* Station pages */
import StationDashboard from "@/pages/station/StationDashboard";
import StationInventory from "@/pages/station/StationInventory";
import StationSwapRequests from "@/pages/station/StationSwapRequests";
import StationCustomers from "@/pages/station/StationCustomers";
import StationBilling from "@/pages/station/StationBilling";
import CustomerView from "@/pages/station/CustomerView";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>

              {/* Homepage */}
              <Route path="/" element={<Index />} />

              {/* Login / Signup */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* ================= CUSTOMER ================= */}

              <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>

                <Route path="/customer" element={<DashboardLayout />}>

                  <Route index element={<CustomerDashboard />} />
                  <Route path="battery" element={<MyBattery />} />
                  <Route path="stations" element={<NearbyStations />} />

                  {/* 🔥 FIXED (removed /customer/) */}
                  <Route path="route" element={<StationRoute />} />

                  <Route path="swaps" element={<SwapHistory />} />
                  <Route path="billing" element={<CustomerBilling />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route path="profile" element={<Profile />} />

                  {/* 🔥 FIXED LOCATION ROUTE */}
                  <Route path="location" element={<LocationPage />} />

                </Route>

              </Route>

              {/* ================= STATION OWNER ================= */}

              <Route element={<ProtectedRoute allowedRoles={["station_owner"]} />}>

                <Route path="/station" element={<DashboardLayout />}>

                  <Route index element={<StationDashboard />} />
                  <Route path="inventory" element={<StationInventory />} />
                  <Route path="swaps" element={<StationSwapRequests />} />
                  <Route path="customers" element={<StationCustomers />} />
                  <Route path="billing" element={<StationBilling />} />
                  <Route path="profile" element={<Profile />} />

                  <Route path="customer-view/:uid" element={<CustomerView />} />

                </Route>

              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />

            </Routes>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;