import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { api, clearTokens, logout as apiLogout, signIn as apiSignIn, signUp as apiSignUp } from "./api";
import type { User } from "./types";

type AuthValue = { user: User | null; ready: boolean; login: (email: string, password: string) => Promise<void>; register: (name: string, email: string, password: string) => Promise<void>; updateUser: (user: User) => void; logout: () => Promise<void> };
const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    async function restore() {
      const token = await SecureStore.getItemAsync("aventra_access");
      if (token) {
        try { const profile = await api<User>("auth/me"); if (active) setUser(profile); }
        catch { await clearTokens(); }
      }
      if (active) setReady(true);
    }
    void restore();
    return () => { active = false; };
  }, []);
  async function login(email: string, password: string) { setUser(await apiSignIn(email, password) as User); }
  async function register(name: string, email: string, password: string) { setUser(await apiSignUp(email, password, name) as User); }
  async function logout() { try { await apiLogout(); } finally { setUser(null); } }
  return <AuthContext.Provider value={{ user, ready, login, register, updateUser: setUser, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
