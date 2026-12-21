import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export interface DataTableColumn {
  key: string;
  header: string;
  align?: "left" | "right" | "center";
}

export interface DataTablePageProps {
  title: string;
  subtitle: string;
  columns: DataTableColumn[];
  rows: Record<string, string | number>[];
}

export function DataTablePage({
  title,
  subtitle,
  columns,
  rows,
}: DataTablePageProps) {
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();

  const visibleRows = useMemo(() => {
    if (!normalizedSearch) return rows;
    return rows.filter((row) =>
      columns.some((col) => String(row[col.key] ?? "").toLowerCase().includes(normalizedSearch)),
    );
  }, [rows, columns, normalizedSearch]);

  return (
    <DashboardShell title={title} subtitle={subtitle}>
      <div className="flex flex-col gap-3">
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gem-subtle" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search this table…"
            className="h-9 w-full rounded-lg border border-gem-border bg-white pl-9 pr-8 text-sm text-gem-ink outline-none placeholder:text-gem-subtle focus:border-gem-accent"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center text-gem-subtle hover:text-gem-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="gem-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gem-border bg-gem-bg">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={`whitespace-nowrap px-4 py-2.5 text-xs font-semibold text-gem-muted ${
                        col.align === "right"
                          ? "text-right"
                          : col.align === "center"
                            ? "text-center"
                            : "text-left"
                      }`}
                    >
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-gem-divider last:border-0 hover:bg-gem-bg/60"
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`gem-num whitespace-nowrap px-4 py-2.5 text-gem-ink ${
                          col.align === "right"
                            ? "text-right"
                            : col.align === "center"
                              ? "text-center"
                              : "text-left"
                        }`}
                      >
                        {row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                {visibleRows.length === 0 && (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-4 py-10 text-center text-sm text-gem-subtle"
                    >
                      No rows match "{search.trim()}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
