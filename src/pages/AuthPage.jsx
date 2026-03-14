import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SplineHero from "./components/SplineHero";
import { Button, Card } from "./components/UI";
import { useAuth } from "../state/AuthContext";

export default function AuthPage({ mode }) {
  const isLogin = mode === "login";
  const navigate = useNavigate();
  const { login, selectedPlan } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (authError) {
      setError(authError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-slate-950 lg:grid-cols-2">
      <div className="p-4 md:p-8">
        <SplineHero
          compact
          showPricing={false}
          title="AI-Driven Sustainability Intelligence for Textile Manufacturing"
          subtitle="Monitor every machine, predict ESG risk, and automate compliance from one copilot."
        />
      </div>
      <div className="grid place-items-center p-4 md:p-8">
        <Card className="w-full max-w-md p-7">
          <h1 className="font-heading text-3xl font-bold">{isLogin ? "Welcome back" : "Create your account"}</h1>
          <p className="mt-2 text-slate-300">{isLogin ? "Continue to your command center." : "Launch your sustainability cockpit in minutes."}</p>
          <div className="mt-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold text-brand-200">
            {selectedPlan} Trial Active
          </div>
          <div className="mt-6 space-y-3">
            <input className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
            <input className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3" value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" />
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" />
              Remember me
            </label>
            <Button className="w-full" onClick={handleSubmit} disabled={submitting}>
              {isLogin ? "Login" : "Sign Up"}
            </Button>
            {error && <p className="text-sm text-rose-300">{error}</p>}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button variant="secondary">Google</Button>
            <Button variant="secondary">Microsoft</Button>
          </div>
          <p className="mt-5 text-sm text-slate-300">
            Want to compare plans?{" "}
            <Link to="/pricing" className="text-ai-300 hover:text-ai-200">
              Go to Pricing
            </Link>
          </p>
          <p className="mt-2 text-sm text-slate-300">
            {isLogin ? "Need an account?" : "Already have an account?"}{" "}
            <Link to={isLogin ? "/signup" : "/login"} className="text-brand-300">
              {isLogin ? "Sign up" : "Login"}
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
