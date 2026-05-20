import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

export default function Login() {
  const { dark } = useTheme();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPw, setShowPw]     = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { alert("Please fill all fields!"); return; }
    alert("Login successful! Welcome back ✈️");
  };

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";
  const lbl  = dark ? "text-slate-400" : "text-slate-600";

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-md mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-700 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-xl shadow-sky-500/25">✈</div>
          <h1 className={`text-3xl font-black ${dark ? "text-white" : "text-slate-900"}`}>Welcome Back</h1>
          <p className={`text-sm mt-2 ${dark ? "text-slate-500" : "text-slate-500"}`}>Sign in to your TravelHub account</p>
        </div>

        <div className={`rounded-3xl border p-8 shadow-xl ${card}`}>
          {/* Social */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[{icon:"🌐",l:"Google"},{icon:"🐦",l:"Twitter"}].map((s,i) => (
              <button key={i} className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-all duration-200 ${dark ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                <span>{s.icon}</span>{s.l}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className={`flex-1 h-px ${dark ? "bg-slate-800" : "bg-slate-200"}`} />
            <span className={`text-xs ${dark ? "text-slate-600" : "text-slate-400"}`}>or continue with email</span>
            <div className={`flex-1 h-px ${dark ? "bg-slate-800" : "bg-slate-200"}`} />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${lbl}`}>Email Address</label>
              <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)}
                className={`px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 ${inp}`} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${lbl}`}>Password</label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} required placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 pr-12 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 ${inp}`} />
                <button type="button" onClick={() => setShowPw(!showPw)} className={`absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-0 cursor-pointer text-lg ${dark ? "text-slate-500" : "text-slate-400"}`}>
                  {showPw ? "🙈" : "👁️"}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="w-4 h-4 accent-sky-600" />
                <span className={`text-sm ${dark ? "text-slate-400" : "text-slate-600"}`}>Remember me</span>
              </label>
              <a href="#" className="text-sm text-sky-500 hover:text-sky-400 font-bold no-underline">Forgot password?</a>
            </div>
            <button type="submit" className="w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 mt-2">
              Sign In →
            </button>
          </form>

          <p className={`text-center text-sm mt-6 ${dark ? "text-slate-500" : "text-slate-500"}`}>
            New to TravelHub?{" "}
            <Link to="/register" className="text-sky-500 font-black no-underline hover:text-sky-400">Create free account →</Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
