import { useState } from "react";
import { useLocation } from "wouter";

export default function LoginPage() {
  const [, navigate] = useLocation();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (phone && password) {
        navigate("/");
      } else {
        setError("Please enter phone number and password.");
      }
      setLoading(false);
    }, 600);
  }

  return (
    <main
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: "#08080C" }}
    >
      <div
        className="absolute top-1/4 right-[-80px] w-80 h-80 rounded-full opacity-10"
        style={{ background: "#00fbfb", filter: "blur(120px)" }}
      />
      <div
        className="absolute bottom-1/4 left-[-80px] w-80 h-80 rounded-full opacity-10"
        style={{ background: "#ffabf3", filter: "blur(120px)" }}
      />

      <div className="w-full max-w-sm relative z-10 animate-fade-up">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4"
            style={{ background: "rgba(0,251,251,0.1)", border: "0.5px solid rgba(0,251,251,0.3)" }}
          >
            <span className="text-2xl">📮</span>
          </div>
          <h1 className="text-2xl font-light tracking-tight text-slate-100">
            Score<span style={{ color: "#00fbfb", textShadow: "0 0 12px rgba(0,251,251,0.4)" }}>More</span>India
          </h1>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 mt-2">
            GDS → MTS Exam Preparation
          </p>
        </div>

        <div className="card rounded-2xl p-8">
          <p className="section-label mb-6 text-center">Sign in to your account</p>

          {error && (
            <div
              className="mb-4 p-3 rounded-xl text-[12px] text-[#f43f5e]"
              style={{ background: "rgba(244,63,94,0.08)", border: "0.5px solid rgba(244,63,94,0.25)" }}
            >
              ⚠ {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Mobile Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                className="w-full px-4 py-3 rounded-xl text-[13px] text-slate-100 font-mono outline-none transition-all"
                style={{
                  background: "rgba(27,27,32,1)",
                  border: "0.5px solid rgba(255,255,255,0.1)",
                  color: "#e4e1e8",
                }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(0,251,251,0.4)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl text-[13px] text-slate-100 font-mono outline-none transition-all"
                style={{
                  background: "rgba(27,27,32,1)",
                  border: "0.5px solid rgba(255,255,255,0.1)",
                  color: "#e4e1e8",
                }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(0,251,251,0.4)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <p className="text-center text-[11px] text-slate-600 mt-6">
            Demo: enter any phone number and password
          </p>
        </div>
      </div>
    </main>
  );
}
