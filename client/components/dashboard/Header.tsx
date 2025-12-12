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
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Branding */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-slate-900 to-slate-700">
            <span className="text-lg font-bold text-white">💎</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Gemstone Insights
            </h1>
            <p className="text-xs text-slate-500">B2B Jewelry Management</p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">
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
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5 text-slate-600" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1 right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-semibold">
                {unreadNotifications}
              </span>
            )}
          </Button>

          {/* Settings */}
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5 text-slate-600" />
          </Button>

          {/* User Menu */}
          <Button variant="ghost" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-slate-900">
              {userName}
            </span>
          </Button>

          {/* Logout */}
          <Button variant="ghost" size="icon">
            <LogOut className="h-5 w-5 text-slate-600" />
          </Button>
        </div>
      </div>
    </header>
  );
}
