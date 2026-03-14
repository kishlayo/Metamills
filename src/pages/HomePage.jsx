import { Link } from "react-router-dom";
import SplineHero from "./components/SplineHero";
import { Button, Card } from "./components/UI";
import FeatureCard from "./components/FeatureCard";

const problems = ["High Resource Usage", "Manual ESG Tracking", "Compliance Risk"];
const features = [
  {
    title: "Machine Analytics",
    description:
      "Monitor machine-level energy usage, efficiency trends, and operational anomalies.",
  },
  {
    title: "AI Sustainability Copilot",
    description:
      "Ask natural language questions and receive AI-driven sustainability recommendations.",
  },
  {
    title: "ESG Report Automation",
    description:
      "Generate structured ESG reports with resource analytics and compliance insights.",
  },
  {
    title: "Multi-Factory Intelligence",
    description:
      "Compare sustainability performance across multiple manufacturing units.",
  },
  {
    title: "Material Intelligence",
    description:
      "Get AI-recommended fiber blend ratios for targeted industrial fabric applications.",
  },
  {
    title: "Digital Thread Traceability",
    description:
      "Track the complete lifecycle of textile batches from sourcing to certification.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-6 md:px-6">
      <SplineHero
        title="AI-Driven Sustainability Intelligence for Textile Manufacturing"
        subtitle="Industrial-grade intelligence for MSMEs to optimize energy, water, and emissions with auditable ESG workflows."
      />

      <section className="space-y-5">
        <h2 className="font-heading text-2xl font-semibold">Problem Statement</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {problems.map((item) => (
            <Card key={item}>
              <h3 className="text-lg font-semibold">{item}</h3>
              <p className="mt-2 text-sm text-slate-300">Scale operations without visibility creates avoidable costs and risk exposure.</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="font-heading text-2xl font-semibold">Core Features</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="font-heading text-2xl font-semibold">How It Works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {["Connect factory data", "Analyze sustainability patterns", "Generate compliance-ready reports"].map((step, i) => (
            <Card key={step}>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-300">Step {i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{step}</h3>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Factories Monitored", value: "140+" },
          { label: "Average Energy Savings", value: "18%" },
          { label: "Monthly ESG Reports", value: "12k+" },
        ].map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm text-slate-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-brand-300">{stat.value}</p>
          </Card>
        ))}
      </section>

      <section className="rounded-3xl border border-brand-500/40 bg-gradient-to-r from-brand-600/25 to-ai-500/20 p-8">
        <h2 className="font-heading text-3xl font-bold">Build a resilient, compliant textile operation with AI.</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/signup">
            <Button>Start Free Trial</Button>
          </Link>
          <Link to="/pricing">
            <Button variant="secondary">View Pricing</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
