import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

const data = [
  { month: "May", value: 2.02 },
  { month: "Jun", value: 2.08 },
  { month: "Jul", value: 2.12 },
  { month: "Aug", value: 2.18 },
  { month: "Sep", value: 2.24 },
  { month: "Oct", value: 2.3 },
  { month: "Nov", value: 2.37 },
  { month: "Dec", value: 2.4 },
];

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-gem-border bg-white px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <p className="text-xs font-medium text-gem-subtle">{label}</p>
      <p className="gem-num mt-0.5 text-sm font-semibold text-gem-ink">
        ${payload[0].value.toFixed(2)}M
      </p>
    </div>
  );
}

export function InventoryValueChart() {
  return (
    <div className="gem-card p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-gem-ink">
            Total inventory value
          </h2>
          <p className="mt-0.5 text-xs text-gem-subtle">Last 8 months</p>
        </div>
        <div className="text-right">
          <div className="gem-num text-xl font-bold text-gem-ink">$2.4M</div>
          <div className="mt-0.5 flex items-center justify-end gap-1 text-xs font-semibold text-gem-good">
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
            +12.5% vs 8 months ago
          </div>
        </div>
      </div>

      <div className="mt-4 h-[220px] w-full sm:h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
            <defs>
              <linearGradient id="gemAccentFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C8933E" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#C8933E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke="#ECE9E2"
              strokeDasharray="0"
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#8A867E", fontSize: 11 }}
              className="font-mono"
              dy={8}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#ECE9E2" }} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#C8933E"
              strokeWidth={2}
              fill="url(#gemAccentFade)"
              dot={false}
              activeDot={{ r: 4, fill: "#C8933E", stroke: "#fff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
