import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Card } from "../UI";

const colors = ["#14b8a6", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7"];

export default function BlendChart({ data }) {
  return (
    <Card className="h-80">
      <h3 className="mb-4 text-lg font-semibold">Blend Ratio Visualization</h3>
      <ResponsiveContainer width="100%" height="75%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
            {data.map((item, index) => (
              <Cell key={item.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-300">
        {data.map((item, index) => (
          <span key={item.name} className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[index % colors.length] }} />
            {item.name} {item.value}%
          </span>
        ))}
      </div>
    </Card>
  );
}
