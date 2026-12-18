import { Bell, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  userName?: string;
  unreadNotifications?: number;
}

export function DashboardHeader({
  userName = "Sankalp",
  unreadNotifications = 3,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4">
        {/* Left: Branding */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex h-8 sm:h-10 w-8 sm:w-10 items-center justify-center rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 flex-shrink-0">
            <span className="text-sm sm:text-lg font-bold text-white">💎</span>
          </div>
          <div className="hidden sm:block min-w-0">
            <h1 className="text-base sm:text-xl font-bold text-slate-900 truncate">
              Gemstone Insights
            </h1>
            <p className="text-xs text-slate-500 truncate">
              B2B Jewelry Management
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 sm:gap-4">
          {/* Status Indicator - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                "bg-green-500 animate-pulse",
              )}
            />
            <span className="text-xs font-medium text-slate-700">
              System Online
            </span>
          </div>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 sm:h-10 sm:w-10"
          >
            <Bell className="h-4 sm:h-5 w-4 sm:w-5 text-slate-600" />
            {unreadNotifications > 0 && (
              <span className="absolute top-0 right-0 h-4 sm:h-5 w-4 sm:w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-semibold">
                {unreadNotifications}
              </span>
            )}
          </Button>

          {/* Settings */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 sm:h-10 sm:w-10"
          >
            <Settings className="h-4 sm:h-5 w-4 sm:w-5 text-slate-600" />
          </Button>

          {/* User Menu - Simplified on mobile */}
          <Button
            variant="ghost"
            className="hidden sm:flex items-center gap-2 h-auto"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-slate-900">
              {userName}
            </span>
          </Button>

          {/* User Avatar - Mobile only */}
          <Button
            variant="ghost"
            size="icon"
            className="flex sm:hidden h-9 w-9"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
              {userName.charAt(0).toUpperCase()}
            </div>
          </Button>

          {/* Logout */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 sm:h-10 sm:w-10"
          >
            <LogOut className="h-4 sm:h-5 w-4 sm:w-5 text-slate-600" />
          </Button>
        </div>
      </div>
    </header>
  );
}
