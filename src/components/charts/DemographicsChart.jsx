import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const tick = { fill: "#475569", fontSize: 12 };

export default function DemographicsChart({ data }) {
  return (
    <div className="h-56 min-w-0 sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 4, left: 0, bottom: 22 }}>
          <defs>
            <linearGradient id="maleFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fb3b0" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#7fb3b0" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="femaleFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b2dfdb" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#b2dfdb" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            interval="preserveStartEnd"
            tickLine={false}
            axisLine={{ stroke: "#cbd5e1" }}
            tick={tick}
            label={{ value: "Time", position: "insideBottom", offset: -18, fill: "#384250", fontWeight: 600 }}
          />
          <YAxis
            domain={[0, 330]}
            ticks={[0, 50, 100, 150, 200, 250, 330]}
            tickLine={false}
            axisLine={{ stroke: "#cbd5e1" }}
            tick={tick}
            label={{ value: "Count", angle: -90, position: "insideLeft", fill: "#384250", fontWeight: 600 }}
          />
          <Tooltip />
          <Area type="monotone" dataKey="male" stroke="#7fb3b0" strokeWidth={2} fill="url(#maleFill)" />
          <Area type="monotone" dataKey="female" stroke="#b2dfdb" strokeWidth={2} fill="url(#femaleFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
