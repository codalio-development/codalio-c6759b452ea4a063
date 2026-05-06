
import { useMemo } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { Home, LayoutDashboard, Boxes, SettingsIcon, Shield, Users, CreditCard, List, PlusCircle } from "lucide-react";

import AppHeader from "./AppHeader";
        export default function Layout() {
  const location = useLocation();
  const isActive = useMemo(() => (path: string) => {
  if (path === "/") return location.pathname === "/";
  return location.pathname.startsWith(path);
  }, [location.pathname]);
        return (
            <SidebarProvider>
    <Sidebar collapsible="icon">
    <SidebarHeader>
    <div className="flex items-center gap-2 px-2 py-1.5">
    <div className="h-7 w-7 rounded-md bg-primary/90" />
    <span className="font-semibold">Codalio</span>
    </div>
    <Separator />
    </SidebarHeader>
    <SidebarContent>
    <ScrollArea className="h-full">
    <SidebarGroup>
    <SidebarGroupLabel>Navigation</SidebarGroupLabel>
    <SidebarGroupContent>
    <SidebarMenu>
    <SidebarMenuItem>
    <SidebarMenuButton asChild isActive={location.pathname === "/"} tooltip="Home">
    <Link to="/">
    <Home />
    <span>Home</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
    <SidebarMenuButton asChild isActive={location.pathname.startsWith("/dashboard")} tooltip="Dashboard">
    <Link to="/dashboard">
    <LayoutDashboard />
    <span>Dashboard</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
    <SidebarMenuButton asChild isActive={location.pathname.startsWith("/products")} tooltip="Products">
    <Link to="/products">
    <Boxes />
    <span>Products</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
    <SidebarMenuButton asChild isActive={location.pathname.startsWith("/admin")} tooltip="Admin">
    <Link to="/admin">
    <Shield />
    <span>Admin</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
    <SidebarMenuButton asChild isActive={location.pathname.startsWith("/settings")} tooltip="Settings">
    <Link to="/settings">
    <SettingsIcon />
    <span>Settings</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    </SidebarMenu>
    </SidebarGroupContent>
    </SidebarGroup>

    <SidebarGroup>
    <SidebarGroupLabel>Shortcuts</SidebarGroupLabel>
    <SidebarGroupContent>
    <SidebarMenu>
    <SidebarMenuItem>
    <SidebarMenuButton asChild tooltip="Product List">
    <Link to="/products/list">
    <List />
    <span>All Products</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
    <SidebarMenuButton asChild tooltip="New Product">
    <Link to="/products/new">
    <PlusCircle />
    <span>New Product</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
    <SidebarMenuButton asChild tooltip="Billing">
    <Link to="/admin/billing">
    <CreditCard />
    <span>Billing</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    <SidebarMenuItem>
    <SidebarMenuButton asChild tooltip="Users">
    <Link to="/admin/users">
    <Users />
    <span>Users</span>
    </Link>
    </SidebarMenuButton>
    </SidebarMenuItem>
    </SidebarMenu>
    </SidebarGroupContent>
    </SidebarGroup>
    </ScrollArea>
    </SidebarContent>
    <SidebarFooter className="px-2 py-2">
    <Button asChild variant="outline" size="sm" className="w-full">
    <a href="https://codalio.example.com" target="_blank" rel="noreferrer">Help Center</a>
    </Button>
    </SidebarFooter>
    </Sidebar>
    <SidebarInset>
    <div className="flex h-14 items-center gap-2 border-b px-3">
    <SidebarTrigger />
    <Separator orientation="vertical" className="mx-1 h-6" />
    <AppHeader />
    </div>
    <div className="w-full min-w-0 flex-1 p-4">
    <Outlet />
    </div>
    </SidebarInset>
    </SidebarProvider>
        );
        }