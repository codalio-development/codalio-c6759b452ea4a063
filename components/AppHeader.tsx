
import { useCallback, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Search, LogOut, User, SettingsIcon, HelpCircle } from "lucide-react";

import ThemeToggle from "./ThemeToggle";
        export default function AppHeader({ c, target }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");

  const crumbs = useMemo(() => {
  const parts = location.pathname.split("/").filter(Boolean);
  const result = [{ label: "Codalio", href: "/" }];
  parts.forEach((part, idx) => {
  const href = "/" + parts.slice(0, idx + 1).join("/");
  result.push({ label: part.charAt(0).toUpperCase() + part.slice(1), href });
  });
  return result;
  }, [location.pathname]);

  const onSearch = useCallback((q: string) => {
  if (!q.trim()) return;
  console.log("search:", q);
  navigate(`/products/list?q=${encodeURIComponent(q)}`);
  }, [navigate]);

  const onSignOut = useCallback(() => {
  console.log("sign out");
  navigate("/");
  }, [navigate]);
        return (
            <div className="flex w-full items-center justify-between gap-3">
    <div className="flex min-w-0 items-center gap-2">
    <Breadcrumb>
    <BreadcrumbList>
    {crumbs.map((c, i) => (
    <BreadcrumbItem key={c.href}>
    <BreadcrumbLink asChild>
    <Link to={c.href}>{c.label}</Link>
    </BreadcrumbLink>
    {i < crumbs.length - 1 && <BreadcrumbSeparator />}
    </BreadcrumbItem>
    ))}
    </BreadcrumbList>
    </Breadcrumb>
    </div>
    <div className="flex items-center gap-2">
    <div className="hidden md:flex items-center gap-2">
    <div className="relative">
    <Input
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && onSearch(query)}
    placeholder="Search…"
    className="w-[260px] pr-8"
    />
    <Search className="absolute right-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
    </div>
    <Button variant="secondary" onClick={() => onSearch(query)}>Search</Button>
    </div>
    <ThemeToggle />
    <Separator orientation="vertical" className="mx-1 h-6" />
    <DropdownMenu>
    <DropdownMenuTrigger asChild>
    <Button variant="ghost" className="gap-2">
    <Avatar className="size-6">
    <AvatarImage src="https://api.dicebear.com/7.x/initials/svg?seed=C" alt="User" />
    <AvatarFallback>U</AvatarFallback>
    </Avatar>
    <span className="hidden sm:inline">You</span>
    </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
    <DropdownMenuItem asChild>
    <Link to="/settings" className="flex items-center gap-2"><SettingsIcon className="size-4" /> Settings</Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
    <a href="https://docs.example.com" target="_blank" rel="noreferrer" className="flex items-center gap-2"><HelpCircle className="size-4" /> Help</a>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem onClick={onSignOut} className="text-destructive flex items-center gap-2"><LogOut className="size-4" /> Sign out</DropdownMenuItem>
    </DropdownMenuContent>
    </DropdownMenu>
    </div>
    </div>
        );
        }