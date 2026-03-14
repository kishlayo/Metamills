import { ResponsiveContainer, LineChart, Line } from "recharts";
import { Card } from "../UI";

export default function MetricCard({ title, value, unit, series, tone = "text-brand-300" }) {
  return (
    <Card className="p-4">
      <p className="text-xs uppercase tracking-wide text-slate-400">{title}</p>
      <p className={`mt-1 text-2xl font-bold ${tone}`}>
        {value}
        <span className="ml-1 text-sm text-slate-400">{unit}</span>
      </p>
      <div className="mt-3 h-16">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={series}>
            <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
