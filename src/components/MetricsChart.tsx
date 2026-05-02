"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MOCK_DATA = [
  { day: "Apr 7", runs: 12, revenue: 340 },
  { day: "Apr 10", runs: 19, revenue: 520 },
  { day: "Apr 13", runs: 14, revenue: 410 },
  { day: "Apr 16", runs: 31, revenue: 890 },
  { day: "Apr 19", runs: 28, revenue: 740 },
  { day: "Apr 22", runs: 44, revenue: 1230 },
  { day: "Apr 25", runs: 37, revenue: 980 },
  { day: "Apr 28", runs: 52, revenue: 1470 },
  { day: "May 1", runs: 48, revenue: 1310 },
  { day: "May 3", runs: 61, revenue: 1820 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1.5">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-zinc-200 font-medium">
          {p.name === "revenue" ? `$${p.value.toLocaleString()}` : `${p.value} runs`}
        </p>
      ))}
    </div>
  );
}

interface MetricsChartProps {
  metric?: "runs" | "revenue";
  data?: typeof MOCK_DATA;
}

export default function MetricsChart({
  metric = "revenue",
  data = MOCK_DATA,
}: MetricsChartProps) {
  const color = metric === "revenue" ? "#3B82F6" : "#10B981";
  const label = metric === "revenue" ? "Revenue Impact ($)" : "Skills Run";

  return (
    <div className="w-full">
      <p className="text-xs text-zinc-500 mb-4">{label} — Last 30 days</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${metric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.15} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 10, fill: "#52525b" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#52525b" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#3f3f46", strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey={metric}
            stroke={color}
            strokeWidth={2}
            fill={`url(#grad-${metric})`}
            dot={false}
            activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
