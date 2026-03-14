import express from "express";
import cors from "cors";
import crypto from "node:crypto";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

const sessions = new Map();

const dashboardData = {
  metrics: [
    { title: "Sustainability Score", value: "79.4", change: "+4.8% month-on-month" },
    { title: "Energy Intensity", value: "2.14 kWh/kg", change: "-3.1% efficiency gain" },
    { title: "Water Usage Efficiency", value: "81%", change: "+2.6% improved recycling" },
    { title: "Waste Ratio", value: "6.8%", change: "-1.2% reduction" },
  ],
  monthlyTrend: [
    { month: "Jan", score: 62, emissions: 79 },
    { month: "Feb", score: 66, emissions: 73 },
    { month: "Mar", score: 68, emissions: 69 },
    { month: "Apr", score: 71, emissions: 63 },
    { month: "May", score: 75, emissions: 58 },
    { month: "Jun", score: 79, emissions: 52 },
  ],
  machineEnergy: [
    { name: "Loom A", energy: 420 },
    { name: "Loom B", energy: 380 },
    { name: "Dye Unit", energy: 510 },
    { name: "Dryer", energy: 290 },
    { name: "Finisher", energy: 335 },
  ],
  emissionSplit: [
    { name: "Electricity", value: 42 },
    { name: "Boilers", value: 24 },
    { name: "Chemical Process", value: 18 },
    { name: "Transport", value: 16 },
  ],
  heatmap: [
    ["green", "yellow", "green", "red"],
    ["yellow", "green", "yellow", "green"],
    ["green", "red", "yellow", "green"],
  ],
};

const enterpriseData = {
  factoryComparison: [
    { name: "Surat Plant", score: 81, emissions: 152, water: 76 },
    { name: "Erode Unit", score: 73, emissions: 188, water: 68 },
    { name: "Tiruppur Mill", score: 85, emissions: 131, water: 82 },
    { name: "Bhilwara Works", score: 69, emissions: 202, water: 62 },
  ],
};

const materialHistory = [
  { id: "B-3091", application: "Filtration", blend: "Cotton 42 / Glass 33 / Carbon 25", time: "2026-03-12 14:22", status: "Approved" },
  { id: "B-3087", application: "Geotextile", blend: "Cotton 50 / Glass 32 / Carbon 18", time: "2026-03-10 10:14", status: "Pending" },
  { id: "B-3072", application: "Ballistic", blend: "Cotton 25 / Glass 28 / Carbon 47", time: "2026-03-07 17:42", status: "Approved" },
];

const digitalState = {
  stageItems: [
    { index: 1, title: "Fiber Sourcing", details: "Supplier lot certificates validated with location and humidity profile.", status: "Completed" },
    { index: 2, title: "Chemical Treatment", details: "Reactive treatment completed at controlled pH and thermal curve.", status: "Completed" },
    { index: 3, title: "Weaving Parameters", details: "Loom configuration synced with tension and shuttle speed benchmarks.", status: "In Progress" },
    { index: 4, title: "Quality Testing", details: "Randomized tensile and defect scans scheduled for shift B.", status: "Pending" },
    { index: 5, title: "Final Certification", details: "Awaiting quality sign-off and compliance lock hash issuance.", status: "Pending" },
  ],
  logs: [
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
  ],
  weaveMetrics: [
    { title: "Warp Tension", value: 42, unit: "N", series: [{ value: 39 }, { value: 41 }, { value: 38 }, { value: 42 }, { value: 42 }] },
    { title: "Beat Frequency", value: 118, unit: "bpm", series: [{ value: 110 }, { value: 114 }, { value: 112 }, { value: 118 }, { value: 116 }] },
    { title: "Shuttle Speed", value: 64, unit: "m/s", series: [{ value: 55 }, { value: 59 }, { value: 61 }, { value: 64 }, { value: 63 }] },
    { title: "Loom Efficiency", value: 91, unit: "%", series: [{ value: 84 }, { value: 86 }, { value: 88 }, { value: 90 }, { value: 91 }] },
  ],
  qcResults: [
    { label: "Tensile Strength Score", value: "89 / 100" },
    { label: "Defect Rate", value: "1.8%" },
    { label: "Pass / Fail Status", value: "PASS" },
    { label: "Inspector Notes", value: "Warp and edge integrity within enterprise tolerance." },
  ],
  summary: {
    batchIdHash: "0x39ad7f2be18f3dc5bc912a2be0457ab62",
    lifecycleCompleted: "64%",
    exportCertificationStatus: "Under Verification",
  },
  insight: "AI Suggestion: Based on QC results and performance metrics, adjusting fiber blend by +5% glass fiber can improve tensile strength.",
};

function getTokenFromHeader(req) {
  const auth = req.headers.authorization ?? "";
  if (!auth.startsWith("Bearer ")) {
    return "";
  }
  return auth.slice(7).trim();
}

function getSession(req) {
  const token = getTokenFromHeader(req);
  if (!token) {
    return null;
  }
  return sessions.get(token) ?? null;
}

app.get("/api/health", (_, res) => {
  res.json({ status: "ok", service: "metamills-backend" });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    res.status(400).json({ message: "Email and password are required." });
    return;
  }
  const token = crypto.randomUUID();
  const session = {
    email,
    selectedPlan: "Growth",
    factory: "Surat Plant",
  };
  sessions.set(token, session);
  res.json({ token, user: session });
});

app.get("/api/auth/session", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Session expired." });
    return;
  }
  res.json({ user: session });
});

app.post("/api/auth/logout", (req, res) => {
  const token = getTokenFromHeader(req);
  if (token) {
    sessions.delete(token);
  }
  res.json({ ok: true });
});

app.patch("/api/user/preferences", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  const { selectedPlan, factory } = req.body ?? {};
  if (selectedPlan) {
    session.selectedPlan = selectedPlan;
  }
  if (factory) {
    session.factory = factory;
  }
  res.json({ user: session });
});

app.get("/api/dashboard", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  res.json(dashboardData);
});

app.get("/api/enterprise", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  res.json(enterpriseData);
});

app.get("/api/material/history", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  res.json({ rows: materialHistory });
});

app.post("/api/material/classify", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  const { strength = 0, filtration = 0, flexibility = 0, weightConstraint = "Medium", applicationType = "Filtration" } = req.body ?? {};
  const carbonBase = Math.round((strength + filtration - flexibility) / 6) + 20;
  const glassBase = Math.round((filtration + (weightConstraint === "Low" ? 8 : 3)) / 3);
  const cottonBase = Math.max(100 - carbonBase - glassBase, 10);
  const total = cottonBase + glassBase + carbonBase;
  const cotton = Math.round((cottonBase / total) * 100);
  const glass = Math.round((glassBase / total) * 100);
  const carbon = 100 - cotton - glass;
  res.json({
    confidence: 92,
    blendData: [
      { name: "Cotton", value: cotton },
      { name: "Glass", value: glass },
      { name: "Carbon", value: carbon },
    ],
    performanceRows: [
      { metric: "Tensile Strength", prediction: `${strength + 14}% uplift`, confidence: "High" },
      { metric: "Filtration Yield", prediction: `${filtration + 12}% retention`, confidence: "High" },
      { metric: "Deformation Stability", prediction: `${Math.max(45, flexibility + 8)} index`, confidence: "Medium" },
      { metric: "Weight Compliance", prediction: `${weightConstraint} profile aligned`, confidence: "Medium" },
    ],
    suggestion: `Suggested Fabric: ${applicationType} Tech Weave`,
  });
});

app.get("/api/digital-thread", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  res.json(digitalState);
});

app.post("/api/digital-thread/batches", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  const { batchName, fiberSource, fiberType, initialBlend, facility } = req.body ?? {};
  res.json({
    ok: true,
    batch: {
      id: `B-${Math.floor(1000 + Math.random() * 9000)}`,
      batchName,
      fiberSource,
      fiberType,
      initialBlend,
      facility,
    },
  });
});

app.post("/api/digital-thread/logs", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  const { type, chemical, temperature, duration, operator } = req.body ?? {};
  const log = {
    id: `L-${903 + digitalState.logs.length}`,
    type: type || "Finishing",
    chemical: chemical || "N/A",
    temperature: temperature || "N/A",
    duration: duration || "N/A",
    operator: operator || "N/A",
    timestamp: new Date().toLocaleString(),
  };
  digitalState.logs = [log, ...digitalState.logs];
  res.json({ log });
});

app.post("/api/reports/generate", (req, res) => {
  const session = getSession(req);
  if (!session) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }
  res.json({
    progress: 100,
    recommendations: [
      "Shift high-load machinery to low-carbon grid time windows.",
      "Install inline water flow sensors for top two dyeing lines.",
      "Automate monthly ESG evidence capture from machine logs.",
    ],
    downloadUrl: "/api/reports/download/latest",
  });
});

app.listen(port, () => {
  console.log(`Metamills backend running on http://localhost:${port}`);
});
