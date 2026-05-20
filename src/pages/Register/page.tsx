import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

export default function Register() {
  const { dark } = useTheme();
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"", confirm:"", country:"", terms:false, newsletter:false });
  const set = (f: string, v: string | boolean) => setForm(p => ({ ...p, [f]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { alert("Passwords do not match!"); return; }
    alert("Account created! Welcome to TravelHub 🎉");
  };

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";
  const lbl  = dark ? "text-slate-400" : "text-slate-600";
  const iCls = `px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 w-full ${inp}`;

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-lg mx-auto px-6 py-14">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-xl">🌍</div>
          <h1 className={`text-3xl font-black ${dark ? "text-white" : "text-slate-900"}`}>Join TravelHub</h1>
          <p className={`text-sm mt-2 ${dark ? "text-slate-500" : "text-slate-500"}`}>Start your journey today — it's free!</p>
        </div>

        <div className={`rounded-3xl border p-8 shadow-xl ${card}`}>
          {/* Perks */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[["🚀","Instant Book"],["💰","Best Rates"],["🔒","Safe & Secure"]].map(([icon, text], i) => (
              <div key={i} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl text-center ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
                <span className="text-xl">{icon}</span>
                <span className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>{text}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${lbl}`}>Full Name *</label>
              <input type="text" required placeholder="John Doe" value={form.name} onChange={e => set("name",e.target.value)} className={iCls} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${lbl}`}>Email Address *</label>
              <input type="email" required placeholder="you@example.com" value={form.email} onChange={e => set("email",e.target.value)} className={iCls} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${lbl}`}>Phone Number</label>
              <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => set("phone",e.target.value)} className={iCls} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-bold ${lbl}`}>Password *</label>
                <input type="password" required placeholder="Min 8 chars" value={form.password} onChange={e => set("password",e.target.value)} className={iCls} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-bold ${lbl}`}>Confirm *</label>
                <input type="password" required placeholder="Repeat" value={form.confirm} onChange={e => set("confirm",e.target.value)} className={iCls} />
              </div>
            </div>

            {form.password.length > 0 && (
              <div className="flex gap-1">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${form.password.length >= i*2 ? i<=1?"bg-red-400":i<=2?"bg-yellow-400":i<=3?"bg-blue-400":"bg-green-400" : dark?"bg-slate-700":"bg-slate-200"}`} />
                ))}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${lbl}`}>Country</label>
              <select value={form.country} onChange={e => set("country",e.target.value)} className={`${iCls} cursor-pointer`}>
                <option value="">Select country</option>
                {["United States","United Kingdom","Canada","Australia","Germany","France","Japan","India","Pakistan","Brazil","Other"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" required checked={form.terms} onChange={e => set("terms",e.target.checked)} className="w-4 h-4 mt-0.5 accent-sky-600 flex-shrink-0" />
              <span className={`text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>
                I agree to the <a href="#" className="text-sky-500 no-underline font-bold">Terms of Service</a> and <a href="#" className="text-sky-500 no-underline font-bold">Privacy Policy</a>
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.newsletter} onChange={e => set("newsletter",e.target.checked)} className="w-4 h-4 accent-sky-600" />
              <span className={`text-sm ${dark ? "text-slate-400" : "text-slate-600"}`}>Subscribe for exclusive travel deals</span>
            </label>

            <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-black rounded-xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg mt-2">
              Create My Account 🌍
            </button>
          </form>

          <p className={`text-center text-sm mt-5 ${dark ? "text-slate-500" : "text-slate-500"}`}>
            Already have an account?{" "}
            <Link to="/login" className="text-sky-500 font-black no-underline hover:text-sky-400">Sign in →</Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
