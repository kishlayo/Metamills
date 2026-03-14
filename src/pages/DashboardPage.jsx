import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
import { fetchDashboard } from "../lib/api";
import { Card, MetricCard } from "./components/UI";

const colors = ["#14b8a6", "#3b82f6", "#22c55e", "#f59e0b"];
const colorMap = { green: "bg-emerald-500/70", yellow: "bg-amber-400/70", red: "bg-rose-500/70" };

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState({
    metrics: [],
    monthlyTrend: [],
    machineEnergy: [],
    emissionSplit: [],
    heatmap: [],
  });

  useEffect(() => {
    let mounted = true;
    const loadDashboard = async () => {
      try {
        const data = await fetchDashboard();
        if (mounted) {
          setDashboard(data);
        }
      } catch {
        if (mounted) {
          setDashboard((prev) => prev);
        }
      }
    };
    loadDashboard();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboard.metrics.map((metric) => (
          <MetricCard key={metric.title} title={metric.title} value={metric.value} change={metric.change} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="h-80">
          <h3 className="mb-4 font-semibold">Monthly Sustainability Trend</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={dashboard.monthlyTrend}>
              <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#14b8a6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card className="h-80">
          <h3 className="mb-4 font-semibold">Machine Energy Consumption</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={dashboard.machineEnergy}>
              <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="energy" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="h-80">
          <h3 className="mb-4 font-semibold">Emission Contribution Pie Chart</h3>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={dashboard.emissionSplit} dataKey="value" cx="50%" cy="50%" outerRadius={90}>
                {dashboard.emissionSplit.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 className="mb-4 font-semibold">Machine Heatmap Grid</h3>
          <div className="grid gap-2">
            {dashboard.heatmap.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-4 gap-2">
                {row.map((cell, colIndex) => (
                  <div key={`${rowIndex}-${colIndex}`} className={`h-12 rounded-xl ${colorMap[cell]}`} />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-4 text-xs text-slate-300">
            <span>Green: Stable</span>
            <span>Yellow: Watch</span>
            <span>Red: Critical</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
