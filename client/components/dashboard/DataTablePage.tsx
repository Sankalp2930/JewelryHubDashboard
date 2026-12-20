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
  return (
    <DashboardShell title={title} subtitle={subtitle}>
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
              {rows.map((row, i) => (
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
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
