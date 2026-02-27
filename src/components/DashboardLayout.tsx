import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, useSidebar,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import {
  LayoutDashboard, Battery, ArrowLeftRight, CreditCard, Bell, Users, MapPin,
  Shield, BarChart3, LogOut, Zap, Settings, AlertTriangle, UserCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useData } from "@/contexts/DataContext";
import LiveIndicator from "@/components/LiveIndicator";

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
  { title: "Suspicious Activity", url: "/admin/security", icon: AlertTriangle },
];

function AppSidebarContent() {
  const { user, logout } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();
  const { notifications } = useData();

  const links = user?.role === "customer" ? customerLinks : user?.role === "station_owner" ? stationLinks : adminLinks;
  const roleLabel = user?.role === "customer" ? "EV Customer" : user?.role === "station_owner" ? "Station Owner" : "Super Admin";
  const unreadCount = notifications.filter((n) => !n.readStatus && n.userId === user?.id).length;

  return (
    <Sidebar collapsible="icon" className="gradient-sidebar border-r-0">
      <SidebarContent>
        {/* Brand */}
        <div className="p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="font-display font-bold text-sm text-sidebar-primary-foreground truncate">BSS</h1>
              <p className="text-[10px] text-sidebar-foreground/60 truncate">{roleLabel}</p>
            </div>
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/40 text-[10px] uppercase tracking-wider">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className="text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors" activeClassName="bg-sidebar-accent text-sidebar-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                      {!collapsed && item.title === "Notifications" && unreadCount > 0 && (
                        <Badge className="ml-auto gradient-primary text-primary-foreground text-[10px] h-5 min-w-5 flex items-center justify-center">{unreadCount}</Badge>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* User + Logout */}
        <div className="mt-auto p-4 border-t border-sidebar-border space-y-2">
          {!collapsed && (
            <div className="mb-2">
              <p className="text-sm font-medium text-sidebar-primary-foreground truncate">{user?.name}</p>
              <p className="text-[11px] text-sidebar-foreground/50 truncate">{user?.email}</p>
            </div>
          )}
          <Button
            variant="ghost"
            size={collapsed ? "icon" : "sm"}
            className="w-full text-sidebar-foreground/60 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent justify-start"
            onClick={() => {
              const prefix = user?.role === "customer" ? "/customer" : user?.role === "station_owner" ? "/station" : "/admin";
              navigate(`${prefix}/profile`);
            }}
          >
            <UserCircle className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="ml-2">Profile</span>}
          </Button>
          <Button
            variant="ghost"
            size={collapsed ? "icon" : "sm"}
            className="w-full text-sidebar-foreground/60 hover:text-destructive hover:bg-destructive/10 justify-start"
            onClick={() => { logout(); navigate("/login"); }}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="ml-2">Logout</span>}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebarContent />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b border-border bg-card/50 backdrop-blur-sm px-4 sticky top-0 z-10">
            <SidebarTrigger className="mr-4" />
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
