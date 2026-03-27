import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, type UserRole } from "@/lib/auth";
import { Package, Loader2, Eye, EyeOff } from "lucide-react";

const ROLES: { value: UserRole; label: string; color: string; bg: string; border: string }[] = [
  { value: "admin", label: "Admin", color: "text-purple-400", bg: "bg-purple-500/20", border: "border-purple-500/40" },
  { value: "manager", label: "Manager", color: "text-blue-400", bg: "bg-blue-500/20", border: "border-blue-500/40" },
  { value: "driver", label: "Driver", color: "text-emerald-400", bg: "bg-emerald-500/20", border: "border-emerald-500/40" },
];

const ACCENT: Record<UserRole, string> = {
  admin: "purple",
  manager: "blue",
  driver: "emerald",
};

const Login = () => {
  const { login, otpLogin } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>("admin");
  const [tab, setTab] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const accent = ACCENT[role];

  const validateEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const validatePhone = (v: string) => /^\d{10}$/.test(v);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!validateEmail(email)) { setError("Enter a valid email address"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    const ok = await login(email, password, role);
    setLoading(false);
    if (ok) {
      navigate(role === "admin" ? "/dashboard" : role === "manager" ? "/dashboard" : "/dashboard");
    } else {
      setError("Invalid credentials for the selected role");
    }
  };

  const handleSendOtp = () => {
    setError("");
    if (!validatePhone(phone)) { setError("Enter a valid 10-digit phone number"); return; }
    setOtpSent(true);
  };

  const handleOtpLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (otp.length !== 4) { setError("Enter the 4-digit OTP"); return; }
    setLoading(true);
    const ok = await otpLogin(phone, otp, role);
    setLoading(false);
    if (ok) {
      navigate("/dashboard");
    } else {
      setError("Invalid OTP or phone number");
    }
  };

  const accentRing = `focus:ring-${accent}-500/40`;
  const accentBorder = `focus:border-${accent}-400`;

  return (
    <div className="min-h-screen bg-[hsl(220,20%,8%)] flex items-center justify-center px-4 py-8">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: role === "admin" ? "#a855f7" : role === "manager" ? "#3b82f6" : "#10b981" }} />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full blur-3xl opacity-8" style={{ background: role === "admin" ? "#a855f7" : role === "manager" ? "#3b82f6" : "#10b981" }} />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8 fade-up">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[hsl(220,15%,14%)] border border-[hsl(220,12%,20%)] mb-4">
            <Package className="w-7 h-7 text-[hsl(30,12%,80%)]" />
          </div>
          <h1 className="text-2xl font-display font-bold text-[hsl(30,10%,92%)] tracking-tight">CourierFlow</h1>
          <p className="text-sm text-[hsl(220,8%,50%)] mt-1">Internal Staff Login</p>
        </div>

        {/* Card */}
        <div className="bg-[hsl(220,15%,12%)] border border-[hsl(220,12%,18%)] rounded-2xl p-6 shadow-2xl shadow-black/30 fade-up" style={{ animationDelay: "100ms" }}>
          {/* Role selector */}
          <div className="mb-6">
            <label className="text-xs font-medium text-[hsl(220,8%,50%)] uppercase tracking-wider mb-3 block">Select Role</label>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map(r => (
                <button
                  key={r.value}
                  onClick={() => { setRole(r.value); setError(""); }}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                    role === r.value
                      ? `${r.bg} ${r.border} ${r.color}`
                      : "bg-[hsl(220,14%,10%)] border-transparent text-[hsl(220,8%,45%)] hover:border-[hsl(220,12%,22%)]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Login method tabs */}
          <div className="flex mb-6 bg-[hsl(220,14%,10%)] rounded-xl p-1">
            <button
              onClick={() => { setTab("email"); setError(""); setOtpSent(false); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                tab === "email"
                  ? "bg-[hsl(220,15%,16%)] text-[hsl(30,10%,90%)] shadow-sm"
                  : "text-[hsl(220,8%,45%)] hover:text-[hsl(220,8%,60%)]"
              }`}
            >
              Email & Password
            </button>
            <button
              onClick={() => { setTab("otp"); setError(""); }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                tab === "otp"
                  ? "bg-[hsl(220,15%,16%)] text-[hsl(30,10%,90%)] shadow-sm"
                  : "text-[hsl(220,8%,45%)] hover:text-[hsl(220,8%,60%)]"
              }`}
            >
              OTP Login
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Email form */}
          {tab === "email" && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="text-sm text-[hsl(220,8%,55%)] mb-1.5 block">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={`${role}@courier.com`}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[hsl(220,14%,10%)] border border-[hsl(220,12%,18%)] text-[hsl(30,10%,90%)] placeholder:text-[hsl(220,8%,35%)] text-sm focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[hsl(220,12%,28%)] transition-all"
                />
              </div>
              <div>
                <label className="text-sm text-[hsl(220,8%,55%)] mb-1.5 block">Password</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[hsl(220,14%,10%)] border border-[hsl(220,12%,18%)] text-[hsl(30,10%,90%)] placeholder:text-[hsl(220,8%,35%)] text-sm focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[hsl(220,12%,28%)] transition-all"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(220,8%,40%)] hover:text-[hsl(220,8%,60%)]">
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-[hsl(220,8%,50%)] cursor-pointer">
                  <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="w-4 h-4 rounded border-[hsl(220,12%,22%)] bg-[hsl(220,14%,10%)]" />
                  Remember me
                </label>
                <button type="button" className="text-sm text-[hsl(220,8%,50%)] hover:text-[hsl(30,12%,80%)] transition-colors">
                  Forgot password?
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                  role === "admin" ? "bg-purple-600 hover:bg-purple-500 text-white" :
                  role === "manager" ? "bg-blue-600 hover:bg-blue-500 text-white" :
                  "bg-emerald-600 hover:bg-emerald-500 text-white"
                } disabled:opacity-50`}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>
          )}

          {/* OTP form */}
          {tab === "otp" && (
            <form onSubmit={handleOtpLogin} className="space-y-4">
              <div>
                <label className="text-sm text-[hsl(220,8%,55%)] mb-1.5 block">Phone Number</label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="9999999999"
                    disabled={otpSent}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[hsl(220,14%,10%)] border border-[hsl(220,12%,18%)] text-[hsl(30,10%,90%)] placeholder:text-[hsl(220,8%,35%)] text-sm focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[hsl(220,12%,28%)] transition-all disabled:opacity-50"
                  />
                  {!otpSent && (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap ${
                        role === "admin" ? "bg-purple-600/20 text-purple-400 hover:bg-purple-600/30" :
                        role === "manager" ? "bg-blue-600/20 text-blue-400 hover:bg-blue-600/30" :
                        "bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30"
                      } transition-all`}
                    >
                      Send OTP
                    </button>
                  )}
                </div>
              </div>
              {otpSent && (
                <>
                  <div>
                    <label className="text-sm text-[hsl(220,8%,55%)] mb-1.5 block">Enter OTP</label>
                    <input
                      type="text"
                      value={otp}
                      onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      placeholder="1234"
                      maxLength={4}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[hsl(220,14%,10%)] border border-[hsl(220,12%,18%)] text-[hsl(30,10%,90%)] placeholder:text-[hsl(220,8%,35%)] text-sm text-center tracking-[0.5em] font-mono focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[hsl(220,12%,28%)] transition-all"
                    />
                    <p className="text-xs text-[hsl(220,8%,40%)] mt-1.5">
                      OTP sent to +91 {phone.slice(0, 2)}****{phone.slice(-2)}
                      <button type="button" onClick={() => { setOtpSent(false); setOtp(""); }} className="ml-2 text-[hsl(30,12%,70%)] hover:underline">Change</button>
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                      role === "admin" ? "bg-purple-600 hover:bg-purple-500 text-white" :
                      role === "manager" ? "bg-blue-600 hover:bg-blue-500 text-white" :
                      "bg-emerald-600 hover:bg-emerald-500 text-white"
                    } disabled:opacity-50`}
                  >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    {loading ? "Verifying…" : "Verify & Sign In"}
                  </button>
                </>
              )}
            </form>
          )}
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-[hsl(220,8%,35%)] mt-6 fade-up" style={{ animationDelay: "200ms" }}>
          Customer? Use your tracking link to view shipment status — no login needed.
        </p>
      </div>
    </div>
  );
};

export default Login;
