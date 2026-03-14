import { useState } from "react";
import { generateReport } from "../lib/api";
import { Button, Card } from "./components/UI";

export default function ReportsPage() {
  const [progress, setProgress] = useState(20);
  const [recommendations, setRecommendations] = useState([
    "Shift high-load machinery to low-carbon grid time windows.",
    "Install inline water flow sensors for top two dyeing lines.",
    "Automate monthly ESG evidence capture from machine logs.",
  ]);

  const generate = async () => {
    const report = await generateReport();
    setProgress(report.progress ?? 100);
    setRecommendations(report.recommendations ?? []);
  };

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold">Report Generation</h1>
      <Card>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={generate}>Generate ESG Report</Button>
          <Button variant="accent">Download PDF</Button>
        </div>
        <div className="mt-6">
          <p className="mb-2 text-sm text-slate-300">Progress Indicator</p>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full bg-gradient-to-r from-brand-500 to-ai-500 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">AI Recommendation Summary</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          {recommendations.map((recommendation) => (
            <li key={recommendation}>{recommendation}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
