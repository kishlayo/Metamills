import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { classifyMaterial, fetchMaterialHistory } from "../../lib/api";
import { Card, Button } from "../components/UI";
import BlendChart from "../components/modules/BlendChart";
import LogTable from "../components/modules/LogTable";
import FeatureGateModal from "../components/modules/FeatureGateModal";
import { useAuth } from "../../state/AuthContext";

const initialRows = [
  { id: "B-3091", application: "Filtration", blend: "Cotton 42 / Glass 33 / Carbon 25", time: "2026-03-12 14:22", status: "Approved" },
  { id: "B-3087", application: "Geotextile", blend: "Cotton 50 / Glass 32 / Carbon 18", time: "2026-03-10 10:14", status: "Pending" },
  { id: "B-3072", application: "Ballistic", blend: "Cotton 25 / Glass 28 / Carbon 47", time: "2026-03-07 17:42", status: "Approved" },
];

export default function MaterialIntelligencePage() {
  const navigate = useNavigate();
  const { isEnterprise, upgradeToEnterprise } = useAuth();
  const [strength, setStrength] = useState(72);
  const [filtration, setFiltration] = useState(66);
  const [flexibility, setFlexibility] = useState(54);
  const [weightConstraint, setWeightConstraint] = useState("Medium");
  const [applicationType, setApplicationType] = useState("Filtration");
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [toast, setToast] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [gateOpen, setGateOpen] = useState(!isEnterprise);
  const [historyRows, setHistoryRows] = useState(initialRows);
  const [blendData, setBlendData] = useState([]);
  const [performanceRows, setPerformanceRows] = useState([]);
  const [suggestion, setSuggestion] = useState("");

  useEffect(() => {
    let mounted = true;
    const loadHistory = async () => {
      try {
        const response = await fetchMaterialHistory();
        if (mounted) {
          setHistoryRows(response.rows ?? initialRows);
        }
      } catch {
        if (mounted) {
          setHistoryRows(initialRows);
        }
      }
    };
    loadHistory();
    return () => {
      mounted = false;
    };
  }, []);

  const tableRows = useMemo(() => {
    return historyRows.filter((row) => {
      const matchesQuery =
        row.id.toLowerCase().includes(query.toLowerCase()) ||
        row.application.toLowerCase().includes(query.toLowerCase()) ||
        row.blend.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" ? true : row.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [historyRows, query, statusFilter]);

  const runClassifier = async () => {
    setLoading(true);
    setShowResult(false);
    try {
      const response = await classifyMaterial({
        strength,
        filtration,
        flexibility,
        weightConstraint,
        applicationType,
      });
      setBlendData(response.blendData ?? []);
      setPerformanceRows(response.performanceRows ?? []);
      setSuggestion(response.suggestion ?? "");
      setConfidence(response.confidence ?? 0);
      setShowResult(true);
      setToast("Optimal fiber blend generated successfully.");
      setTimeout(() => setToast(""), 2600);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="font-heading text-3xl font-bold">Material Intelligence</h1>
        <p className="mt-2 text-slate-300">Composite Material ML Classifier for performance-optimized textile engineering.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <h2 className="text-lg font-semibold">Target Application Input Panel</h2>
          <div className="mt-4 space-y-4">
            <RangeField label="Target Strength" value={strength} onChange={setStrength} />
            <RangeField label="Filtration Efficiency" value={filtration} onChange={setFiltration} />
            <RangeField label="Flexibility" value={flexibility} onChange={setFlexibility} />
            <div>
              <p className="mb-1 text-sm text-slate-300">Weight Constraint</p>
              <select value={weightConstraint} onChange={(e) => setWeightConstraint(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <p className="mb-1 text-sm text-slate-300">Application Type</p>
              <select value={applicationType} onChange={(e) => setApplicationType(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm">
                <option>Filtration</option>
                <option>Geotextile</option>
                <option>Ballistic</option>
                <option>Industrial</option>
              </select>
            </div>
            <Button className="w-full" onClick={runClassifier}>
              Generate Optimal Fiber Blend
            </Button>
          </div>
        </Card>

        <div className="xl:col-span-2">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-4 md:grid-cols-2">
                <SkeletonCard />
                <SkeletonCard />
              </motion.div>
            ) : showResult ? (
              <motion.div key="result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid gap-4 md:grid-cols-2">
                <BlendChart data={blendData} />
                <Card>
                  <h3 className="text-lg font-semibold">Recommended Blend Output</h3>
                  <div className="mt-4">
                    <p className="text-sm text-slate-400">Confidence Score</p>
                    <div className="mt-2 h-3 w-full rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-ai-500" style={{ width: `${confidence}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-brand-300">{confidence}% certainty</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-ai-500/20 px-3 py-1 text-xs font-semibold text-ai-200">{suggestion}</span>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead className="text-left text-slate-400">
                        <tr>
                          <th className="pb-2">Metric</th>
                          <th className="pb-2">Prediction</th>
                          <th className="pb-2">Confidence</th>
                        </tr>
                      </thead>
                      <tbody>
                        {performanceRows.map((row) => (
                          <tr key={row.metric} className="border-t border-slate-800 text-slate-200">
                            <td className="py-2">{row.metric}</td>
                            <td>{row.prediction}</td>
                            <td>{row.confidence}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <Card className="grid h-full min-h-72 place-items-center border-dashed border-slate-700 text-center">
                <p className="max-w-md text-slate-300">Configure inputs and generate blend recommendation to view visualization and performance prediction.</p>
              </Card>
            )}
          </AnimatePresence>
        </div>
      </div>

      <LogTable
        title="Historical Recommendations"
        columns={[
          { key: "id", label: "Batch ID" },
          { key: "application", label: "Application" },
          { key: "blend", label: "Recommended Blend" },
          { key: "time", label: "Timestamp" },
          { key: "status", label: "Status" },
        ]}
        rows={tableRows}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search by batch, application, or blend"
        controls={
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm">
            <option>All</option>
            <option>Approved</option>
            <option>Pending</option>
          </select>
        }
      />

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed right-5 top-5 z-50 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <FeatureGateModal
        open={gateOpen}
        onUpgrade={() => {
          upgradeToEnterprise();
          setGateOpen(false);
        }}
        onClose={() => {
          setGateOpen(false);
          navigate("/dashboard");
        }}
      />
    </div>
  );
}

function RangeField({ label, value, onChange }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <p className="text-slate-300">{label}</p>
        <span className="text-brand-300">{value}</span>
      </div>
      <input type="range" min={0} max={100} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-teal-400" />
    </div>
  );
}

function SkeletonCard() {
  return (
    <Card className="h-80 animate-pulse">
      <div className="h-5 w-40 rounded bg-slate-700" />
      <div className="mt-6 h-44 rounded-2xl bg-slate-800" />
      <div className="mt-4 h-4 w-32 rounded bg-slate-700" />
    </Card>
  );
}
