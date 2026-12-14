import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "./supabase";

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  hasAdmin: boolean | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpAdmin: (email: string, password: string) => Promise<{ error: string | null; needsConfirmation?: boolean }>;
  claimAdmin: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshStatus: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasAdmin, setHasAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshStatus = useCallback(async () => {
    if (!supabase) {
      setIsAdmin(false);
      setHasAdmin(null);
      return;
    }
    const { data, error } = await supabase.rpc("portfolio_admin_status");
    if (!error && data && typeof data === "object") {
      setHasAdmin(Boolean((data as { has_admin?: boolean }).has_admin));
      setIsAdmin(Boolean((data as { is_admin?: boolean }).is_admin));
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let active = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      setSession(data.session);
      await refreshStatus();
      if (active) setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      void refreshStatus();
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [refreshStatus]);

  const claimAdmin = useCallback(async (): Promise<{ error: string | null }> => {
    if (!supabase) return { error: "Supabase belum terkonfigurasi." };
    const { data, error } = await supabase.rpc("claim_portfolio_admin");
    if (error) return { error: error.message };
    await refreshStatus();
    if (!data) {
      return { error: "Akun admin sudah terdaftar sebelumnya. Silakan login dengan akun admin tersebut." };
    }
    return { error: null };
  }, [refreshStatus]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<{ error: string | null }> => {
      if (!supabase) return { error: "Supabase belum terkonfigurasi." };
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) {
        if (error.message.toLowerCase().includes("invalid login credentials")) {
          return { error: "Email atau password salah. Coba cek lagi ya." };
        }
        return { error: error.message };
      }

      const { data: statusData } = await supabase.rpc("portfolio_admin_status");
      const status = statusData as { has_admin?: boolean; is_admin?: boolean } | null;

      // If no admin has been claimed yet, automatically claim for this signed-in user
      if (status && !status.has_admin) {
        const claimed = await claimAdmin();
        if (claimed.error) return claimed;
        return { error: null };
      }

      await refreshStatus();
      if (status && !status.is_admin) {
        await supabase.auth.signOut();
        return { error: "Akun ini tidak memiliki akses admin CMS." };
      }

      return { error: null };
    },
    [claimAdmin, refreshStatus],
  );

  const signUpAdmin = useCallback(
    async (
      email: string,
      password: string,
    ): Promise<{ error: string | null; needsConfirmation?: boolean }> => {
      if (!supabase) return { error: "Supabase belum terkonfigurasi." };
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      if (error) return { error: error.message };

      if (!data.session) {
        return {
          error: null,
          needsConfirmation: true,
        };
      }

      const claimed = await claimAdmin();
      return { error: claimed.error };
    },
    [claimAdmin],
  );

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    await refreshStatus();
  }, [refreshStatus]);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        isAdmin,
        hasAdmin,
        loading,
        signIn,
        signUpAdmin,
        claimAdmin,
        signOut,
        refreshStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
