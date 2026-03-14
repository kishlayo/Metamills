import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loadSession, loginRequest, logoutRequest, updatePreferences } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Growth");
  const [factory, setFactory] = useState("Surat Plant");
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const hydrateSession = async () => {
      try {
        const response = await loadSession();
        if (!mounted) {
          return;
        }
        setIsAuthenticated(true);
        setSelectedPlan(response.user.selectedPlan ?? "Growth");
        setFactory(response.user.factory ?? "Surat Plant");
      } catch {
        if (!mounted) {
          return;
        }
        setIsAuthenticated(false);
      } finally {
        if (mounted) {
          setIsAuthLoading(false);
        }
      }
    };
    hydrateSession();
    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const response = await loginRequest({ email, password });
    setIsAuthenticated(true);
    setSelectedPlan(response.user.selectedPlan ?? "Growth");
    setFactory(response.user.factory ?? "Surat Plant");
  }, []);

  const logout = useCallback(async () => {
    await logoutRequest();
    setIsAuthenticated(false);
  }, []);

  const persistSelectedPlan = useCallback(async (plan) => {
    setSelectedPlan(plan);
    try {
      const response = await updatePreferences({ selectedPlan: plan });
      setSelectedPlan(response.user.selectedPlan ?? plan);
    } catch {
      setSelectedPlan(plan);
    }
  }, []);

  const persistFactory = useCallback(async (nextFactory) => {
    setFactory(nextFactory);
    try {
      const response = await updatePreferences({ factory: nextFactory });
      setFactory(response.user.factory ?? nextFactory);
    } catch {
      setFactory(nextFactory);
    }
  }, []);

  const upgradeToEnterprise = useCallback(async () => {
    await persistSelectedPlan("Enterprise");
  }, [persistSelectedPlan]);

  const value = useMemo(
    () => ({
      isAuthenticated,
      selectedPlan,
      factory,
      isAuthLoading,
      setFactory: persistFactory,
      login,
      logout,
      upgradeToEnterprise,
      setSelectedPlan: persistSelectedPlan,
      isEnterprise: selectedPlan.toLowerCase() === "enterprise",
    }),
    [factory, isAuthLoading, isAuthenticated, login, logout, persistFactory, persistSelectedPlan, selectedPlan, upgradeToEnterprise],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
