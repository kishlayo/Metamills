import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { fetchDashboard, fetchEnterprise } from "../lib/api";
import { Card } from "./components/UI";
import { useAuth } from "../state/AuthContext";

const colors = ["#14b8a6", "#3b82f6", "#22c55e", "#f97316"];

export default function EnterprisePage() {
  const { isEnterprise } = useAuth();
  const [factoryComparison, setFactoryComparison] = useState([]);
  const [monthlyTrend, setMonthlyTrend] = useState([]);

  useEffect(() => {
    let mounted = true;
    const loadEnterprise = async () => {
      try {
        const [enterprise, dashboard] = await Promise.all([fetchEnterprise(), fetchDashboard()]);
        if (!mounted) {
          return;
        }
        setFactoryComparison(enterprise.factoryComparison ?? []);
        setMonthlyTrend(dashboard.monthlyTrend ?? []);
      } catch {
        if (!mounted) {
          return;
        }
        setFactoryComparison([]);
        setMonthlyTrend([]);
      }
    };
    loadEnterprise();
    return () => {
      mounted = false;
    };
  }, []);

  if (!isEnterprise) {
    return (
      <Card className="max-w-2xl p-8">
        <h1 className="text-2xl font-semibold">Enterprise Plan Required</h1>
        <p className="mt-2 text-slate-300">Upgrade from Growth to access multi-factory comparison and cross-factory intelligence.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold">Enterprise Multi-Factory Dashboard</h1>
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Factory Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-slate-400">
              <tr>
                <th className="pb-2">Factory</th>
                <th className="pb-2">Sustainability Score</th>
                <th className="pb-2">Emissions</th>
                <th className="pb-2">Water Efficiency</th>
              </tr>
            </thead>
            <tbody>
              {factoryComparison.map((factory) => (
                <tr key={factory.name} className="border-t border-slate-800">
                  <td className="py-2">{factory.name}</td>
                  <td>{factory.score}</td>
                  <td>{factory.emissions}</td>
                  <td>{factory.water}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="h-80">
          <h3 className="mb-4 font-semibold">Sustainability Score Ranking Chart</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={factoryComparison}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="score" fill="#14b8a6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="h-80">
          <h3 className="mb-4 font-semibold">Total Emissions Contribution Pie</h3>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={factoryComparison} dataKey="emissions" nameKey="name" outerRadius={90}>
                {factoryComparison.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="h-80">
        <h3 className="mb-4 font-semibold">Cross-Factory Trend Graph</h3>
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={monthlyTrend}>
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line dataKey="score" stroke="#3b82f6" strokeWidth={3} />
            <Line dataKey="emissions" stroke="#14b8a6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
