import { Card, Button } from "./components/UI";
import { useAuth } from "../state/AuthContext";

export default function SettingsPage() {
  const { selectedPlan, setSelectedPlan } = useAuth();

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-bold">Settings</h1>
      <Card className="space-y-4">
        <div>
          <p className="text-sm text-slate-400">Current Plan</p>
          <p className="mt-1 text-xl font-semibold text-brand-300">{selectedPlan}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setSelectedPlan("Basic")}>
            Switch to Basic
          </Button>
          <Button variant="secondary" onClick={() => setSelectedPlan("Growth")}>
            Switch to Growth
          </Button>
          <Button variant="accent" onClick={() => setSelectedPlan("Enterprise")}>
            Switch to Enterprise
          </Button>
        </div>
      </Card>
    </div>
  );
}
