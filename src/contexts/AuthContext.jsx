import { createContext, useCallback, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children, authApi, initialUser = null }) {
  const [user, setUser] = useState(initialUser);
  // Keep access tokens in memory. Avoid localStorage for session credentials.
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (credentials) => {
    if (!authApi?.login) throw new Error("AuthProvider requires authApi.login().");
    setLoading(true);
    try {
      const result = await authApi.login(credentials);
      setUser(result.user);
      setAccessToken(result.accessToken ?? null);
      return result;
    } finally {
      setLoading(false);
    }
  }, [authApi]);

  const register = useCallback(async (payload) => {
    if (!authApi?.register) throw new Error("AuthProvider requires authApi.register().");
    setLoading(true);
    try {
      return await authApi.register(payload);
    } finally {
      setLoading(false);
    }
  }, [authApi]);

  const logout = useCallback(async () => {
    try {
      await authApi?.logout?.({ accessToken });
    } finally {
      setUser(null);
      setAccessToken(null);
    }
  }, [authApi, accessToken]);

  const refreshUser = useCallback(async () => {
    if (!authApi?.getCurrentUser) return null;
    setLoading(true);
    try {
      const result = await authApi.getCurrentUser({ accessToken });
      setUser(result?.user ?? result ?? null);
      return result;
    } catch (error) {
      setUser(null);
      setAccessToken(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [authApi, accessToken]);

  const value = useMemo(() => ({
    user, accessToken, isAuthenticated: Boolean(user), loading,
    login, register, logout, refreshUser, setUser,
  }), [user, accessToken, loading, login, register, logout, refreshUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider.");
  return value;
}
