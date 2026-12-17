import {
  Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

// Red "LIVE" badge drawn at the top of the dashed marker line
function LiveLabel({ viewBox }) {
  const { x, y } = viewBox;
  return (
    <g>
      <rect x={x - 12} y={y - 28} width={24} height={52} rx={5} fill="#c62828" />
      <text
        x={x}
        y={y - 2}
        transform={`rotate(-90 ${x} ${y - 2})`}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#fff"
        fontSize={11}
        fontWeight={700}
      >
        LIVE
      </text>
    </g>
  );
}

const tick = { fill: "#475569", fontSize: 12 };

export default function OccupancyChart({ data, liveTime }) {
  return (
    <div className="h-56 min-w-0 sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 30, right: 4, left: 0, bottom: 22 }}>
          <defs>
            <linearGradient id="occFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fb3b0" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#7fb3b0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            interval="preserveStartEnd"
            tickLine={false}
            axisLine={{ stroke: "#cbd5e1" }}
            tick={tick}
            label={{ value: "Time", position: "insideBottom", offset: -18, fill: "#0f172a", fontWeight: 600 }}
          />
          <YAxis
            domain={[0, 250]}
            ticks={[50, 100, 150, 200, 250]}
            tickLine={false}
            axisLine={{ stroke: "#cbd5e1" }}
            tick={tick}
            label={{ value: "Count", angle: -90, position: "insideLeft", fill: "#0f172a", fontWeight: 600 }}
          />
          <Tooltip />
          <Area type="monotone" dataKey="occupancy" stroke="#6fb0a8" strokeWidth={2} fill="url(#occFill)" />
          {liveTime && (
            <ReferenceLine x={liveTime} stroke="#c62828" strokeDasharray="4 4" strokeWidth={2} label={<LiveLabel />} />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
