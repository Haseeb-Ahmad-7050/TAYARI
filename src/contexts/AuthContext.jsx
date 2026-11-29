import { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";
import { loginApi, signupApi, logoutApi } from "../services/api.js";
import { loadState, saveState, removeState } from "../utils/storage.js";

const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
});

AuthContext.displayName = "AuthContext";

function decodeToken(token) {
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
}

function isTokenValid(token) {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) return false;
  return decoded.exp > Date.now();
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, check for existing token
  useEffect(() => {
    const storedToken = loadState("auth_token");
    const storedUser = loadState("auth_user");
    if (storedToken && isTokenValid(storedToken) && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
    } else {
      // Clear expired/invalid tokens
      removeState("auth_token");
      removeState("auth_user");
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    const result = await loginApi(email, password);
    setToken(result.token);
    setUser(result.user);
    saveState("auth_token", result.token);
    saveState("auth_user", result.user);
    return result;
  }, []);

  const signup = useCallback(async (data) => {
    const result = await signupApi(data);
    return result;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } catch {
      // ignore errors during logout
    }
    setToken(null);
    setUser(null);
    removeState("auth_token");
    removeState("auth_user");
  }, []);

  const isAuthenticated = Boolean(token && user);

  const value = useMemo(
    () => ({ user, token, isAuthenticated, loading, login, signup, logout }),
    [user, token, isAuthenticated, loading, login, signup, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
