import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authApi } from "../api/services";
import { tokenStore } from "../api/client";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!tokenStore.get());

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const res = await authApi.me();
    setUser(res.data);
    return res.data;
  }, []);

  useEffect(() => {
    if (!tokenStore.get()) return;
    refreshUser().catch(logout).finally(() => setLoading(false));
  }, [refreshUser, logout]);

  useEffect(() => {
    window.addEventListener("auth:expired", logout);
    return () => window.removeEventListener("auth:expired", logout);
  }, [logout]);

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    tokenStore.set(res.token);
    return refreshUser();
  };

  const value = { user, loading, login, logout, refreshUser, isAdmin: user?.role === "admin" };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
