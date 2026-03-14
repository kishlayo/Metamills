import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../state/AuthContext";
import { Button } from "./UI";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Overview", to: "/dashboard" },
  { label: "Machines", to: "/dashboard" },
  { label: "Material Intelligence", to: "/material-intelligence", enterprise: true },
  { label: "Digital Thread", to: "/digital-thread", enterprise: true },
  { label: "Reports", to: "/reports" },
  { label: "Enterprise View", to: "/enterprise", enterprise: true },
  { label: "Settings", to: "/settings" },
];

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [pendingRoute, setPendingRoute] = useState("/enterprise");
  const { factory, setFactory, logout, isEnterprise, upgradeToEnterprise } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (item) => {
    if (item.enterprise && !isEnterprise) {
      setPendingRoute(item.to);
      setGateOpen(true);
      return;
    }
    navigate(item.to);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex">
        <aside className={`fixed inset-y-0 left-0 z-30 w-72 border-r border-slate-800 bg-slate-900/80 p-4 backdrop-blur lg:relative lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} transition`}>
          <Link to="/" className="mb-6 block rounded-xl border border-slate-700 bg-slate-950/70 p-3">
            <p className="text-xs uppercase tracking-wider text-brand-300">Metamills</p>
            <p className="mt-1 font-heading text-lg">AI Sustainability Copilot</p>
          </Link>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item)}
                className={`block w-full rounded-xl px-4 py-3 text-left text-sm transition ${
                  location.pathname === item.to ? "bg-brand-500/20 text-brand-100" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <Button className="mt-6 w-full" variant="secondary" onClick={logout}>
            Logout
          </Button>
        </aside>

        <div className="flex-1 lg:ml-0">
          <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 px-4 py-3 backdrop-blur md:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button className="rounded-lg border border-slate-700 p-2 lg:hidden" onClick={() => setMobileOpen((v) => !v)}>
                  ☰
                </button>
                <select
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
                  value={factory}
                  onChange={(e) => setFactory(e.target.value)}
                >
                  <option>Surat Plant</option>
                  <option>Tiruppur Mill</option>
                  <option>Erode Unit</option>
                </select>
              </div>
              <div className="flex items-center gap-3">
                <button className="rounded-full border border-slate-700 p-2">🔔</button>
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-400 to-ai-500" />
              </div>
            </div>
          </header>
          <main className="p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>

      <AnimatePresence>
        {gateOpen && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="glass-card w-full max-w-lg p-6" initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 12 }}>
              <h3 className="text-xl font-semibold">Enterprise Plan Required</h3>
              <p className="mt-2 text-slate-300">
                This feature is available in Enterprise Plan. Upgrade to unlock multi-factory intelligence.
              </p>
              <div className="mt-5 flex gap-3">
                <Button
                  variant="accent"
                  onClick={() => {
                    upgradeToEnterprise();
                    setGateOpen(false);
                    navigate(pendingRoute);
                  }}
                >
                  Upgrade to Enterprise
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setGateOpen(false);
                    navigate("/dashboard");
                  }}
                >
                  Not Now
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
