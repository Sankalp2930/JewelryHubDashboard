import { RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface FileSyncSectionProps {
  title: string;
  description?: string;
  lastSynced: string;
  records: number;
}

export function FileSyncSection({
  title,
  description,
  lastSynced: initialLastSynced,
  records,
}: FileSyncSectionProps) {
  const [status, setStatus] = useState<"idle" | "syncing" | "synced" | "error">(
    "idle",
  );
  const [lastSynced, setLastSynced] = useState(initialLastSynced);

  const handleSync = () => {
    setStatus("syncing");
    setTimeout(() => {
      // Demo: occasionally simulate a failed sync
      const failed = Math.random() < 0.1;
      if (failed) {
        setStatus("error");
      } else {
        setStatus("synced");
        setLastSynced("Just now");
      }
      setTimeout(() => setStatus("idle"), 2000);
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col gem-card p-2.5 sm:p-3.5">
      {/* Header */}
      <div className="mb-2 flex-shrink-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs sm:text-sm font-semibold text-gem-ink truncate">
            {title}
          </h3>
          <Badge
            variant="outline"
            className="flex-shrink-0 text-[9px] px-1.5 py-0 font-medium text-gem-subtle"
          >
            {records.toLocaleString()} records
          </Badge>
        </div>
        <p className="mt-0.5 text-[11px] sm:text-xs text-gem-subtle line-clamp-1">
          {description}
        </p>
      </div>

      {/* Sync Row */}
      <div
        className={cn(
          "flex items-center justify-between gap-2 rounded-md border px-2.5 py-2 transition-colors",
          status === "synced"
            ? "border-gem-good/30 bg-gem-good/10"
            : status === "error"
              ? "border-gem-bad/30 bg-gem-bad/10"
              : "border-gem-border bg-gem-bg",
        )}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          {status === "synced" ? (
            <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-gem-good" />
          ) : status === "error" ? (
            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 text-gem-bad" />
          ) : (
            <RefreshCw
              className={cn(
                "h-3.5 w-3.5 flex-shrink-0 text-gem-subtle",
                status === "syncing" && "animate-spin text-gem-info",
              )}
            />
          )}
          <span className="text-[11px] sm:text-xs text-gem-muted truncate">
            {status === "syncing"
              ? "Syncing from server…"
              : status === "synced"
                ? "Synced just now"
                : status === "error"
                  ? "Sync failed"
                  : `Last synced ${lastSynced}`}
          </span>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={handleSync}
          disabled={status === "syncing"}
          className="h-6 px-2 text-[10px] sm:text-xs flex-shrink-0"
        >
          {status === "syncing" ? "Syncing" : "Sync Now"}
        </Button>
      </div>
    </div>
  );
}
