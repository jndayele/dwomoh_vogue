import { useState, useEffect, useCallback } from "react";

export interface DvUser {
  name: string;
  email: string;
  points: number;
  orders: number;
  avatar: string | null;
}

const STORAGE_KEY = "dv_user";

export function useAuth() {
  const [user, setUser] = useState<DvUser | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handler = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        setUser(stored ? JSON.parse(stored) : null);
      } catch {
        setUser(null);
      }
    };
    window.addEventListener("storage", handler);
    window.addEventListener("auth-change", handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("auth-change", handler);
    };
  }, []);

  const login = useCallback((userData: DvUser) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
    window.dispatchEvent(new Event("auth-change"));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    window.dispatchEvent(new Event("auth-change"));
  }, []);

  const isLoggedIn = !!user;
  const firstName = user?.name?.split(" ")[0] || "";

  return { user, isLoggedIn, firstName, login, logout };
}
