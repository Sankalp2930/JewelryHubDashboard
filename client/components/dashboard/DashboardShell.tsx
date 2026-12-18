import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutGrid,
  Workflow,
  FolderOpen,
  MessageSquare,
  Upload,
  Settings,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: ReactNode;
}

const navItems: NavItem[] = [
  {
    label: "Overview",
    href: "/",
    icon: <LayoutGrid className="h-[18px] w-[18px]" />,
  },
  {
    label: "Production",
    href: "/production-priority",
    icon: <Workflow className="h-[18px] w-[18px]" />,
  },
  {
    label: "Catalog",
    href: "/catalog",
    icon: <FolderOpen className="h-[18px] w-[18px]" />,
  },
  {
    label: "Quoter",
    href: "/quoter",
    icon: <MessageSquare className="h-[18px] w-[18px]" />,
  },
  {
    label: "File Upload",
    href: "/file-upload",
    icon: <Upload className="h-[18px] w-[18px]" />,
  },
];

interface DashboardShellProps {
  title: string;
  subtitle?: string;
  headerRight?: ReactNode;
  userName?: string;
  unreadNotifications?: number;
  children: ReactNode;
}

export function DashboardShell({
  title,
  subtitle,
  headerRight,
  userName = "Sankalp",
  unreadNotifications = 3,
  children,
}: DashboardShellProps) {
  const location = useLocation();
  // Remember the sidebar state between pages and visits
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("sidebar-collapsed") === "true",
  );
  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", String(collapsed));
  }, [collapsed]);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-gem-bg font-sans text-gem-ink">
      {/* Sidebar: full width with labels, or collapsed to icons with small labels */}
      <aside
        className={cn(
          "hidden lg:flex flex-shrink-0 flex-col gap-6 overflow-y-auto overflow-x-hidden bg-gem-sidebar py-4 text-gem-sidebartext transition-[width] duration-200",
          collapsed ? "w-[88px] px-2" : "w-[280px] px-4",
        )}
      >
        <div
          className={cn(
            "flex items-center pt-1",
            collapsed ? "flex-col gap-3" : "justify-between gap-2.5 px-2",
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gem-accent text-sm font-bold text-white">
              G
            </div>
            {!collapsed && (
              <span className="truncate font-display text-[17px] font-bold text-white">
                Gemstone Insights
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-gem-sidebartext transition-colors hover:bg-gem-sidebar-hover hover:text-white"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-[18px] w-[18px]" />
            ) : (
              <PanelLeftClose className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>

        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const active = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "border-l-2 transition-colors",
                  collapsed
                    ? "flex flex-col items-center justify-center gap-1 rounded-r-lg px-1 py-2.5 text-[10px] leading-tight"
                    : "flex h-10 items-center gap-3 rounded-r-lg px-3 text-sm",
                  active
                    ? "border-blue-500 bg-gem-accent/20 font-semibold text-white"
                    : "border-transparent font-normal text-gem-sidebartext hover:bg-gem-sidebar-hover hover:text-white",
                )}
              >
                {item.icon}
                <span className={cn(collapsed && "text-center")}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-2 border-t border-gem-sidebar-hover pt-4">
          <button
            type="button"
            title={collapsed ? "Settings" : undefined}
            className={cn(
              "rounded-lg text-gem-sidebartext transition-colors hover:bg-gem-sidebar-hover hover:text-white",
              collapsed
                ? "flex flex-col items-center gap-1 px-1 py-2.5 text-[10px]"
                : "flex h-10 items-center gap-3 px-3 text-sm",
            )}
          >
            <Settings className="h-[18px] w-[18px]" />
            Settings
          </button>
          <div
            className={cn(
              "flex items-center gap-2.5 py-1",
              collapsed ? "justify-center" : "px-3",
            )}
            title={collapsed ? userName : undefined}
          >
            <div className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-full bg-gem-sidebar-hover text-xs font-semibold text-white">
              {userName.charAt(0).toUpperCase()}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-[13px] font-semibold text-white">
                  {userName}
                </div>
                <div className="text-[11px] text-gem-subtle">Operations</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-[72px] flex-shrink-0 flex-wrap items-center justify-between gap-4 border-b border-gem-divider bg-white px-8 py-3.5">
          <div className="min-w-0">
            <h1 className="truncate text-[24px] font-bold text-gem-ink">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 text-sm text-gem-muted">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {headerRight}
            <div className="relative">
              <Bell className="h-[19px] w-[19px] text-gem-muted" />
              {unreadNotifications > 0 && (
                <div className="absolute -right-1 -top-0.5 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-gem-accent text-[9px] font-bold text-white">
                  {unreadNotifications}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page links for screens too narrow for the sidebar */}
        <nav className="flex gap-1 overflow-x-auto border-b border-gem-border bg-white px-4 py-2 lg:hidden">
          {navItems.map((item) => {
            const active = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex flex-shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-gem-accent-soft text-gem-accent font-semibold"
                    : "text-gem-muted font-medium hover:bg-gem-bg",
                )}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Only this area scrolls; the sidebar and header stay in place */}
        <main className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
