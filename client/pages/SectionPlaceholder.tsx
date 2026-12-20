import { DashboardShell } from "@/components/dashboard/DashboardShell";
import type { NavCategory, NavItem } from "@/lib/navConfig";

interface SectionPlaceholderProps {
  item?: NavItem;
  category: NavCategory;
}

export function SectionPlaceholder({ item, category }: SectionPlaceholderProps) {
  const Icon = item?.icon ?? category.icon;
  const title = item?.label ?? category.label;
  const subtitle = item?.desc ?? `${category.label} tools live here once they're built.`;

  const siblingItems = [
    ...category.items,
    ...(category.subgroups?.flatMap((sg) => sg.items) ?? []),
  ].filter((i) => i.key !== item?.key);

  return (
    <DashboardShell title={title} subtitle={subtitle}>
      <div className="gem-card flex flex-col items-center gap-3 p-10 text-center sm:p-16">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gem-bg text-gem-subtle">
          <Icon className="h-5 w-5" />
        </div>
        <p className="max-w-md text-sm text-gem-muted">
          {item
            ? "This page isn't built in this preview yet."
            : "Nothing is built in this section yet."}
        </p>
      </div>

      {siblingItems.length > 0 && (
        <div className="gem-card p-4 sm:p-6">
          <h2 className="mb-4 text-base font-bold text-gem-ink">
            Also in {category.label}
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {siblingItems.map((sibling) => {
              const SiblingIcon = sibling.icon;
              return (
                <div
                  key={sibling.key}
                  className="flex items-start gap-2.5 rounded-lg border border-gem-border p-3"
                >
                  <SiblingIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-gem-subtle" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-gem-ink">
                      {sibling.label}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-gem-muted">
                      {sibling.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

export default SectionPlaceholder;
