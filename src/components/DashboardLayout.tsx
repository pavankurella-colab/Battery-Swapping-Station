import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

import { NavLink } from "@/components/NavLink";

import {
  LayoutDashboard,
  Battery,
  ArrowLeftRight,
  CreditCard,
  Bell,
  Users,
  MapPin,
  BarChart3,
  LogOut,
  Zap,
  AlertTriangle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useData } from "@/contexts/DataContext";
import LiveIndicator from "@/components/LiveIndicator";

/* -------------------- LINKS -------------------- */

const customerLinks = [
  { title: "Dashboard", url: "/customer", icon: LayoutDashboard },
  { title: "My Battery", url: "/customer/battery", icon: Battery },
  { title: "Nearby Stations", url: "/customer/stations", icon: MapPin },
  { title: "Swap History", url: "/customer/swaps", icon: ArrowLeftRight },
  { title: "Billing", url: "/customer/billing", icon: CreditCard },
  { title: "Notifications", url: "/customer/notifications", icon: Bell },
];

const stationLinks = [
  { title: "Dashboard", url: "/station", icon: LayoutDashboard },
  { title: "Inventory", url: "/station/inventory", icon: Battery },
  { title: "Swap Requests", url: "/station/swaps", icon: ArrowLeftRight },
  { title: "Customers", url: "/station/customers", icon: Users },
  { title: "Billing", url: "/station/billing", icon: CreditCard },
];

const adminLinks = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Stations", url: "/admin/stations", icon: MapPin },
  { title: "Batteries", url: "/admin/batteries", icon: Battery },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
  { title: "Security", url: "/admin/security", icon: AlertTriangle },
];

/* -------------------- SIDEBAR -------------------- */

function AppSidebarContent() {
  const { user, role, logout } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();
  const { notifications } = useData();

  const links =
    role === "customer"
      ? customerLinks
      : role === "station_owner"
      ? stationLinks
      : adminLinks;

  const roleLabel =
    role === "customer"
      ? "EV Customer"
      : role === "station_owner"
      ? "Station Owner"
      : "Admin";

  const unreadCount = notifications.filter((n) => !n.readStatus).length;

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent>
        {/* Brand */}
        <div className="p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>

          {!collapsed && (
            <div>
              <h1 className="font-bold text-sm">BSS</h1>
              <p className="text-xs text-gray-500">{roleLabel}</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url}>
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* User */}
        <div className="mt-auto p-4 border-t space-y-2">
          {!collapsed && (
            <div className="text-sm">
              <p className="font-medium">{user?.email}</p>
            </div>
          )}

          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            <LogOut className="h-4 w-4 mr-2" />
            {!collapsed && "Logout"}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

/* -------------------- MAIN LAYOUT -------------------- */

const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebarContent />

        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center justify-between border-b px-4">
            <SidebarTrigger />
            <LiveIndicator />
          </header>

          <main className="flex-1 p-6 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;