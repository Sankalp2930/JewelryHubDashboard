import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, LayoutGrid, ChevronDown, Settings, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatWidget } from "@/components/chat/ChatWidget";
import {
  NAV_CATEGORIES,
  MISC_ITEM,
  type NavCategory,
  type NavItem,
} from "@/lib/navConfig";

function categoryContainsPath(category: NavCategory, pathname: string) {
  if (category.items.some((i) => i.path === pathname)) return true;
  if (category.subgroups?.some((sg) => sg.items.some((i) => i.path === pathname)))
    return true;
  return pathname === `/section/${category.key}`;
}

const leafBase =
  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors";
const leafActive = "bg-white/[0.08] text-white font-semibold";
const leafInactive = "text-[#C9C6C0] font-medium hover:bg-white/[0.06]";

function LeafLink({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link to={item.path} className={cn(leafBase, active ? leafActive : leafInactive)}>
      <Icon className="h-4 w-4 flex-shrink-0" />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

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
  const pathname = location.pathname;

  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());
  const [openSubgroups, setOpenSubgroups] = useState<Set<string>>(new Set());

  // Auto-expand whichever category (and subgroup) holds the active route,
  // so landing on a deep page doesn't leave the sidebar collapsed around it.
  useEffect(() => {
    NAV_CATEGORIES.forEach((cat) => {
      if (categoryContainsPath(cat, pathname)) {
        setOpenCategories((prev) => new Set(prev).add(cat.key));
      }
      cat.subgroups?.forEach((sg) => {
        if (sg.items.some((i) => i.path === pathname)) {
          setOpenSubgroups((prev) => new Set(prev).add(`${cat.key}/${sg.key}`));
        }
      });
    });
  }, [pathname]);

  const toggleCategory = (key: string) =>
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const toggleSubgroup = (id: string) =>
    setOpenSubgroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-gem-bg font-sans text-gem-ink">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-[264px] flex-shrink-0 flex-col gap-5 overflow-y-auto bg-gem-sidebar p-5 text-[#E9E7E2]">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gem-accent text-sm font-bold text-gem-sidebar">
            G
          </div>
          <span className="text-[17px] font-semibold tracking-tight">
            Gemstone Insights
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-0.5">
          <Link
            to="/"
            className={cn(
              leafBase,
              "px-3 py-2.5 text-sm",
              pathname === "/" ? leafActive : leafInactive,
            )}
          >
            <LayoutGrid className="h-[18px] w-[18px] flex-shrink-0" />
            Overview
          </Link>

          {NAV_CATEGORIES.map((cat) => {
            const CatIcon = cat.icon;
            const hasChildren = cat.items.length > 0 || !!cat.subgroups?.length;
            const active = categoryContainsPath(cat, pathname);

            if (!hasChildren) {
              return (
                <Link
                  key={cat.key}
                  to={`/section/${cat.key}`}
                  className={cn(
                    leafBase,
                    "px-3 py-2.5 text-sm",
                    active ? leafActive : leafInactive,
                  )}
                >
                  <CatIcon className="h-[18px] w-[18px] flex-shrink-0" />
                  {cat.label}
                </Link>
              );
            }

            const open = openCategories.has(cat.key);
            return (
              <div key={cat.key} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.key)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active ? "text-white" : "text-[#C9C6C0] hover:bg-white/[0.06]",
                  )}
                >
                  <CatIcon className="h-[18px] w-[18px] flex-shrink-0" />
                  <span className="flex-1 truncate text-left">{cat.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 flex-shrink-0 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>

                {open && (
                  <div className="ml-[13px] flex flex-col gap-0.5 border-l border-white/10 py-0.5 pl-3">
                    {cat.items.map((item) => (
                      <LeafLink key={item.key} item={item} active={pathname === item.path} />
                    ))}

                    {cat.subgroups?.map((sg) => {
                      const sgId = `${cat.key}/${sg.key}`;
                      const sgOpen = openSubgroups.has(sgId);
                      const sgActive = sg.items.some((i) => i.path === pathname);
                      const SgIcon = sg.icon;
                      return (
                        <div key={sg.key} className="flex flex-col">
                          <button
                            type="button"
                            onClick={() => toggleSubgroup(sgId)}
                            className={cn(
                              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                              sgActive
                                ? "text-white"
                                : "text-[#C9C6C0] hover:bg-white/[0.06]",
                            )}
                          >
                            <SgIcon className="h-4 w-4 flex-shrink-0" />
                            <span className="flex-1 truncate text-left">{sg.label}</span>
                            <ChevronDown
                              className={cn(
                                "h-3 w-3 flex-shrink-0 transition-transform",
                                sgOpen && "rotate-180",
                              )}
                            />
                          </button>
                          {sgOpen && (
                            <div className="ml-3 flex flex-col gap-0.5 border-l border-white/10 py-0.5 pl-3">
                              {sg.items.map((item) => (
                                <LeafLink
                                  key={item.key}
                                  item={item}
                                  active={pathname === item.path}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <LeafLink
            item={MISC_ITEM}
            active={pathname === MISC_ITEM.path}
          />
        </nav>

        <div className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-5">
          <button className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#C9C6C0] transition-colors hover:bg-white/[0.06]">
            <Settings className="h-[18px] w-[18px]" />
            Settings
          </button>
          <div className="flex items-center gap-2.5 px-3 py-1">
            <div className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-full bg-[#2B2A27] text-xs font-semibold text-[#E9E7E2]">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold text-white">
                {userName}
              </div>
              <div className="text-[11px] text-gem-subtle">Operations</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-[72px] flex-shrink-0 flex-wrap items-center justify-between gap-4 border-b border-gem-border bg-white px-8 py-3.5">
          <div className="min-w-0">
            <h1 className="truncate text-[25px] font-semibold tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 text-sm text-gem-muted">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {headerRight}
            <div className="relative">
              <Bell className="h-[19px] w-[19px] text-[#4A4740]" />
              {unreadNotifications > 0 && (
                <div className="absolute -right-1 -top-0.5 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-gem-accent text-[9px] font-bold text-gem-sidebar">
                  {unreadNotifications}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Top-level links for screens too narrow for the sidebar */}
        <nav className="flex gap-1 overflow-x-auto border-b border-gem-border bg-white px-4 py-2 lg:hidden">
          <Link
            to="/"
            className={cn(
              "flex flex-shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
              pathname === "/"
                ? "bg-gem-sidebar text-white font-semibold"
                : "text-gem-muted font-medium hover:bg-gem-bg",
            )}
          >
            <LayoutGrid className="h-4 w-4" />
            Overview
          </Link>
          {NAV_CATEGORIES.map((cat) => {
            const CatIcon = cat.icon;
            const active = categoryContainsPath(cat, pathname);
            const target =
              cat.items[0]?.path ??
              cat.subgroups?.[0]?.items[0]?.path ??
              `/section/${cat.key}`;
            return (
              <Link
                key={cat.key}
                to={target}
                className={cn(
                  "flex flex-shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-gem-sidebar text-white font-semibold"
                    : "text-gem-muted font-medium hover:bg-gem-bg",
                )}
              >
                <CatIcon className="h-4 w-4" />
                {cat.label}
              </Link>
            );
          })}
          <Link
            to={MISC_ITEM.path}
            className={cn(
              "flex flex-shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
              pathname === MISC_ITEM.path
                ? "bg-gem-sidebar text-white font-semibold"
                : "text-gem-muted font-medium hover:bg-gem-bg",
            )}
          >
            <Upload className="h-4 w-4" />
            File Upload
          </Link>
        </nav>

        {/* Only this area scrolls; the sidebar and header stay in place */}
        <main className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6 sm:p-8">
          {children}
        </main>
      </div>

      <ChatWidget />
    </div>
  );
}
