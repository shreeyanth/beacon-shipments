import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type UserRole = "admin" | "manager" | "driver";

export interface AuthUser {
  email?: string;
  phone?: string;
  role: UserRole;
  name: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  otpLogin: (phone: string, otp: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const MOCK_CREDENTIALS: Record<string, { password: string; role: UserRole; name: string }> = {
  "admin@courier.com": { password: "password123", role: "admin", name: "Admin User" },
  "manager@courier.com": { password: "password123", role: "manager", name: "Manager User" },
  "driver@courier.com": { password: "password123", role: "driver", name: "Driver User" },
};

const MOCK_OTP = { phone: "9999999999", otp: "1234" };

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback(async (email: string, password: string, role: UserRole): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1200));
    const cred = MOCK_CREDENTIALS[email.toLowerCase()];
    if (cred && cred.password === password && cred.role === role) {
      setUser({ email, role, name: cred.name });
      return true;
    }
    return false;
  }, []);

  const otpLogin = useCallback(async (phone: string, otp: string, role: UserRole): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1200));
    if (phone === MOCK_OTP.phone && otp === MOCK_OTP.otp) {
      setUser({ phone, role, name: `${role.charAt(0).toUpperCase() + role.slice(1)} (OTP)` });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, login, otpLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
