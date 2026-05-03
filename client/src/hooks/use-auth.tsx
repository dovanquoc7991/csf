import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { apiRequest } from "@/lib/queryClient";

export interface AuthUser {
  id: number;
  username: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      // Sử dụng apiRequest để đảm bảo gửi đúng headers và xử lý lỗi
      const res = await apiRequest("GET", "http://localhost:8000/api/user");
      const u = await res.json();
      setUser(u);
    } catch (error: any) {
      // Nếu có lỗi (ví dụ: 401 Unauthorized), đặt user về null
      setUser(null);
      // Có thể log lỗi để debug nếu cần
      console.error("Lỗi khi làm mới thông tin người dùng:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const login = async (username: string, password: string) => {
    const res = await apiRequest("POST", "http://localhost:8000/api/login", { username, password });
    const u = (await res.json()) as AuthUser;
    setUser(u);
    return u;
  };

  const logout = async () => {
    await apiRequest("POST", "http://localhost:8000/api/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
