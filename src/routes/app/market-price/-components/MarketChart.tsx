import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

/* -------------------- TOOLTIP -------------------- */

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const value = Number(payload[0]?.value ?? 0);

    return (
      <div className="bg-[#140A1F]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black mb-1">
          {payload[0]?.payload?.day}
        </p>
        <p className="text-xl font-black text-white italic tracking-tighter">
          ₹{value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
      </div>
    );
  }
  return null;
};

/* -------------------- TYPES -------------------- */

interface MarketChartProps {
  data: { day: string; price: number }[];
  color: string;
  chartKey: number;
}

/* -------------------- CHART -------------------- */

export function MarketChart({ data, color, chartKey }: MarketChartProps) {
  // Debug: Check if data is actually reaching the component
  // console.log("Chart Render - Points:", data?.length, "Color:", color);

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full min-h-[300px] text-gray-500 text-sm border border-dashed border-white/10 rounded-3xl">
        <div className="text-center">
          <p className="animate-pulse">Loading market data...</p>
        </div>
      </div>
    );
  }

  // Generate a unique ID for the gradient based on the chartKey
  const gradientId = `gradient-${chartKey}`;

  return (
    <div className="w-full h-full min-h-[350px]"> {/* Wrapper ensures height visibility */}
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          key={chartKey}
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="rgba(255,255,255,0.03)"
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6b7280", fontSize: 10, fontWeight: 700 }}
            dy={10}
            interval="preserveStartEnd" // Changed from 0 to help Recharts calculate
            minTickGap={10}
          />

          <YAxis
            hide={false} // Temporarily set to false to see if the axis appears
            orientation="right"
            tick={{ fill: "#4b5563", fontSize: 8 }}
            axisLine={false}
            tickLine={false}
            domain={['dataMin - 100', 'dataMax + 100']} // Simpler domain calculation
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }}
          />

          <Area
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={3}
            fill={`url(#${gradientId})`} // Link to the dynamic ID
            animationDuration={1000}
            isAnimationActive={true}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}