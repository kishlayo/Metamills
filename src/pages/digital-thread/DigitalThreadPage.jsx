import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createDigitalBatch, createDigitalLog, fetchDigitalThread } from "../../lib/api";
import { Card, Button } from "../components/UI";
import TimelineStep from "../components/modules/TimelineStep";
import LogTable from "../components/modules/LogTable";
import MetricCard from "../components/modules/MetricCard";
import InsightPanel from "../components/modules/InsightPanel";
import FeatureGateModal from "../components/modules/FeatureGateModal";
import { useAuth } from "../../state/AuthContext";

const stageItems = [
  { index: 1, title: "Fiber Sourcing", details: "Supplier lot certificates validated with location and humidity profile.", status: "Completed" },
  { index: 2, title: "Chemical Treatment", details: "Reactive treatment completed at controlled pH and thermal curve.", status: "Completed" },
  { index: 3, title: "Weaving Parameters", details: "Loom configuration synced with tension and shuttle speed benchmarks.", status: "In Progress" },
  { index: 4, title: "Quality Testing", details: "Randomized tensile and defect scans scheduled for shift B.", status: "Pending" },
  { index: 5, title: "Final Certification", details: "Awaiting quality sign-off and compliance lock hash issuance.", status: "Pending" },
];

const initialLogs = [
  {
    id: "L-901",
    type: "Pre-Treatment",
    chemical: "Sodium Carbonate",
    temperature: "42°C",
    duration: "35 min",
    operator: "R. Patel",
    timestamp: "2026-03-14 08:42",
  },
  {
    id: "L-902",
    type: "Dye Fixation",
    chemical: "Acetic Acid",
    temperature: "58°C",
    duration: "20 min",
    operator: "J. Shah",
    timestamp: "2026-03-14 09:36",
  },
];

export default function DigitalThreadPage() {
  const navigate = useNavigate();
  const { isEnterprise, upgradeToEnterprise } = useAuth();
  const [batchName, setBatchName] = useState("Batch-AI-392");
  const [fiberSource, setFiberSource] = useState("Gujarat");
  const [fiberType, setFiberType] = useState("Cotton + Glass");
  const [initialBlend, setInitialBlend] = useState("45:35:20");
  const [facility, setFacility] = useState("Surat Plant");
  const [activeStage, setActiveStage] = useState(1);
  const [logs, setLogs] = useState(initialLogs);
  const [query, setQuery] = useState("");
  const [logModal, setLogModal] = useState(false);
  const [loadingTimeline, setLoadingTimeline] = useState(false);
  const [toast, setToast] = useState("");
  const [gateOpen, setGateOpen] = useState(!isEnterprise);
  const [timelineSteps, setTimelineSteps] = useState(stageItems);
  const [weaveMetrics, setWeaveMetrics] = useState([]);
  const [qcResults, setQcResults] = useState([]);
  const [summary, setSummary] = useState({
    batchIdHash: "",
    lifecycleCompleted: "",
    exportCertificationStatus: "",
  });
  const [insightMessage, setInsightMessage] = useState("");
  const [newLog, setNewLog] = useState({
    type: "Finishing",
    chemical: "",
    temperature: "",
    duration: "",
    operator: "",
  });

  useEffect(() => {
    let mounted = true;
    const loadDigitalThread = async () => {
      try {
        const response = await fetchDigitalThread();
        if (!mounted) {
          return;
        }
        setTimelineSteps(response.stageItems ?? stageItems);
        setLogs(response.logs ?? initialLogs);
        setWeaveMetrics(response.weaveMetrics ?? []);
        setQcResults(response.qcResults ?? []);
        setSummary(response.summary ?? {});
        setInsightMessage(response.insight ?? "");
      } catch {
        if (!mounted) {
          return;
        }
        setTimelineSteps(stageItems);
        setLogs(initialLogs);
      }
    };
    loadDigitalThread();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredLogs = useMemo(() => {
    return logs.filter((row) =>
      `${row.type} ${row.chemical} ${row.operator} ${row.timestamp}`.toLowerCase().includes(query.toLowerCase()),
    );
  }, [logs, query]);

  const createBatch = async () => {
    setLoadingTimeline(true);
    try {
      await createDigitalBatch({
        batchName,
        fiberSource,
        fiberType,
        initialBlend,
        facility,
      });
      setLoadingTimeline(false);
      setToast("New digital thread batch created successfully.");
      setTimeout(() => setToast(""), 2600);
    } catch {
      setLoadingTimeline(false);
    }
  };

  const addLog = async () => {
    const response = await createDigitalLog(newLog);
    setLogs((prev) => [response.log, ...prev]);
    setLogModal(false);
    setToast("Chemical treatment log added.");
    setTimeout(() => setToast(""), 2400);
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="font-heading text-3xl font-bold">Digital Thread</h1>
        <p className="mt-2 text-slate-300">Supply Chain Digital Thread across sourcing, treatment, weaving, and quality certification.</p>
      </div>

      <Card>
        <h2 className="text-lg font-semibold">Create New Batch</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          <Input value={batchName} setValue={setBatchName} label="Batch Name" />
          <Input value={fiberSource} setValue={setFiberSource} label="Fiber Source Location" />
          <Input value={fiberType} setValue={setFiberType} label="Fiber Type" />
          <Input value={initialBlend} setValue={setInitialBlend} label="Initial Blend Ratio" />
          <Input value={facility} setValue={setFacility} label="Production Facility" />
        </div>
        <Button className="mt-4" onClick={createBatch}>
          Create Batch
        </Button>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Batch Timeline Visualization</h2>
        <div className="mt-4 grid gap-3">
          {loadingTimeline
            ? [...Array(3)].map((_, index) => (
                <div key={index} className="h-20 animate-pulse rounded-2xl border border-slate-800 bg-slate-900" />
              ))
            : timelineSteps.map((step) => (
                <TimelineStep key={step.index} step={step} active={activeStage === step.index} onToggle={() => setActiveStage(activeStage === step.index ? -1 : step.index)} />
              ))}
        </div>
      </Card>

      <LogTable
        title="Chemical Treatment Logs"
        columns={[
          { key: "type", label: "Treatment Type" },
          { key: "chemical", label: "Chemical Used" },
          { key: "temperature", label: "Temperature" },
          { key: "duration", label: "Duration" },
          { key: "operator", label: "Operator" },
          { key: "timestamp", label: "Timestamp" },
        ]}
        rows={filteredLogs}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search treatment logs"
        addLabel="Add Log"
        onAdd={() => setLogModal(true)}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {weaveMetrics.map((metric) => (
          <MetricCard key={metric.title} title={metric.title} value={metric.value} unit={metric.unit} series={metric.series} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <h2 className="text-lg font-semibold">QC Results Panel</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {qcResults.map((item) => (
              <QCRow key={item.label} label={item.label} value={item.value} />
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold">Immutable Batch Record Summary</h2>
          <div className="mt-3 space-y-3 text-sm">
            <div>
              <p className="text-slate-400">Batch ID Hash</p>
              <p className="mt-1 break-all text-ai-300">{summary.batchIdHash}</p>
            </div>
            <div>
              <p className="text-slate-400">Lifecycle Completed</p>
              <p className="mt-1 text-brand-300">{summary.lifecycleCompleted}</p>
            </div>
            <div>
              <p className="text-slate-400">Export Certification Status</p>
              <p className="mt-1 text-amber-300">{summary.exportCertificationStatus}</p>
            </div>
          </div>
          <Button className="mt-5 w-full" variant="accent">
            Download Production Report
          </Button>
        </Card>
      </div>

      <InsightPanel message={insightMessage} />

      <AnimatePresence>
        {logModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4">
            <motion.div initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 8 }} className="glass-card w-full max-w-lg p-6">
              <h3 className="text-lg font-semibold">Add Chemical Treatment Log</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <Input value={newLog.type} setValue={(value) => setNewLog((s) => ({ ...s, type: value }))} label="Treatment Type" />
                <Input value={newLog.chemical} setValue={(value) => setNewLog((s) => ({ ...s, chemical: value }))} label="Chemical Used" />
                <Input value={newLog.temperature} setValue={(value) => setNewLog((s) => ({ ...s, temperature: value }))} label="Temperature" />
                <Input value={newLog.duration} setValue={(value) => setNewLog((s) => ({ ...s, duration: value }))} label="Duration" />
                <Input value={newLog.operator} setValue={(value) => setNewLog((s) => ({ ...s, operator: value }))} label="Operator" />
              </div>
              <div className="mt-5 flex gap-3">
                <Button variant="accent" onClick={addLog}>
                  Save Log
                </Button>
                <Button variant="secondary" onClick={() => setLogModal(false)}>
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed right-5 top-5 z-50 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200">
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

function Input({ label, value, setValue }) {
  return (
    <label className="text-sm">
      <p className="mb-1 text-slate-300">{label}</p>
      <input value={value} onChange={(e) => setValue(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2" />
    </label>
  );
}

function QCRow({ label, value }) {
  const displayValue =
    label === "Pass / Fail Status" ? (
      <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-xs font-semibold text-emerald-300">{value}</span>
    ) : (
      value
    );

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <div className="mt-2 text-sm text-slate-200">{displayValue}</div>
    </div>
  );
}
