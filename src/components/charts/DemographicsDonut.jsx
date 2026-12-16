import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { User } from "lucide-react";

// data: [{ name: "Male", value: 55, color }, { name: "Female", value: 45, color }]
export default function DemographicsDonut({ data }) {
  const male = data.find((d) => d.name === "Male");
  const female = data.find((d) => d.name === "Female");

  return (
    <div>
      <div className="relative mx-auto h-48 w-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius="72%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              paddingAngle={4}
              cornerRadius={10}
              stroke="none"
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm text-slate-600">Total Crowd</span>
          <span className="text-lg font-semibold text-slate-900">100%</span>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {[
          { item: male, label: "Males" },
          { item: female, label: "Females" },
        ].map(({ item, label }) =>
          item ? (
            <li key={label} className="flex items-center gap-3 text-sm font-medium text-slate-900">
              <User className="h-5 w-5" style={{ color: item.color }} />
              {item.value}% {label}
            </li>
          ) : null
        )}
      </ul>
    </div>
  );
}
