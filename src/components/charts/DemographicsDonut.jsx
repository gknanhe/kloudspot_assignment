import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import maleIcon from "../../assets/icons/male.svg";
import femaleIcon from "../../assets/icons/female.svg";

// data: [{ name: "Male", value: 55, color }, { name: "Female", value: 45, color }]
export default function DemographicsDonut({ data }) {
  const male = data.find((d) => d.name === "Male");
  const female = data.find((d) => d.name === "Female");

  return (
    <div>
      <div className="relative mx-auto h-44 w-44 sm:h-48 sm:w-48">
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
          { item: male, label: "Males", icon: maleIcon },
          { item: female, label: "Females", icon: femaleIcon },
        ].map(({ item, label, icon }) =>
          item ? (
            <li key={label} className="flex items-center gap-3 text-sm font-medium text-slate-900">
              <img src={icon} alt="" className="h-5 w-auto" />
              {item.value}% {label}
            </li>
          ) : null
        )}
      </ul>
    </div>
  );
}
