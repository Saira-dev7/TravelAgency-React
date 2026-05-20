import { useState } from "react";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const badges = [
  { icon:"✈️", label:"First Booking",    earned:true  },
  { icon:"⭐", label:"Top Reviewer",     earned:true  },
  { icon:"🌍", label:"Globe Trotter",    earned:true  },
  { icon:"🏆", label:"Loyalty Champion", earned:false },
  { icon:"💎", label:"VIP Traveler",     earned:false },
  { icon:"🚀", label:"Early Explorer",   earned:true  },
];

const trips = [
  { dest:"Maldives",    emoji:"🏝️", date:"Jun 2024", status:"Completed", rating:5 },
  { dest:"Switzerland", emoji:"🏔️", date:"Jul 2024", status:"Upcoming",  rating:0 },
  { dest:"Tokyo",       emoji:"🗼",  date:"Aug 2024", status:"Upcoming",  rating:0 },
  { dest:"Paris",       emoji:"🗽",  date:"Apr 2024", status:"Completed", rating:5 },
];

export default function Profile() {
  const { dark, toggle } = useTheme();
  const [tab, setTab] = useState<"info"|"security"|"appearance">("info");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name:"John Doe", email:"john@example.com",
    phone:"+1 (555) 123-4567", bio:"Adventure seeker & travel enthusiast. Visited 20+ countries.",
    country:"United States", passport:"AB1234567",
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";
  const lbl  = dark ? "text-slate-400" : "text-slate-600";
  const iCls = `px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 w-full ${inp}`;
  const tabA = dark ? "bg-slate-800 text-white font-black" : "bg-sky-50 text-sky-700 font-black";
  const tabI = dark ? "text-slate-500 hover:text-slate-300 hover:bg-slate-800" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50";

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Profile Header Card */}
        <div className={`rounded-3xl border overflow-hidden mb-6 ${card}`}>
          <div className="h-32 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-700 relative">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[size:16px_16px]" />
          </div>
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 mb-5">
              <div className="flex items-end gap-4">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white text-2xl font-black shadow-xl flex-shrink-0 ${dark ? "border-4 border-slate-900" : "border-4 border-white"}`}>
                  JD
                </div>
                <div className="mb-1">
                  <h1 className={`text-xl font-black ${dark ? "text-white" : "text-slate-900"}`}>{form.name}</h1>
                  <p className={`text-sm ${dark ? "text-slate-500" : "text-slate-400"}`}>{form.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-black rounded-full shadow">✨ Premium</span>
                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${dark ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-600"}`}>Since 2022</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-3">
              {[{v:"4",l:"Trips"},{v:"$8.5K",l:"Spent"},{v:"2,450",l:"Points"},{v:"6",l:"Reviews"}].map((s,i) => (
                <div key={i} className={`rounded-xl p-3 text-center ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
                  <div className={`text-lg font-black ${dark ? "text-white" : "text-slate-900"}`}>{s.v}</div>
                  <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-500"}`}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Tab Nav */}
            <div className={`rounded-2xl border overflow-hidden ${card}`}>
              {[{id:"info",icon:"👤",label:"Profile Info"},{id:"security",icon:"🔒",label:"Security"},{id:"appearance",icon:"🎨",label:"Appearance"}].map(t => (
                <button key={t.id} onClick={() => setTab(t.id as any)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm border-0 cursor-pointer transition-all duration-200 text-left ${tab===t.id ? tabA : tabI}`}>
                  <span>{t.icon}</span>{t.label}
                </button>
              ))}
            </div>

            {/* Badges */}
            <div className={`rounded-2xl border p-5 ${card}`}>
              <h3 className={`text-sm font-black mb-4 ${dark ? "text-white" : "text-slate-900"}`}>🏅 Travel Badges</h3>
              <div className="grid grid-cols-3 gap-2">
                {badges.map((b, i) => (
                  <div key={i} className={`flex flex-col items-center gap-1 p-2.5 rounded-xl text-center transition-all duration-200 ${b.earned ? dark ? "bg-sky-950 border border-sky-800" : "bg-sky-50 border border-sky-100" : dark ? "bg-slate-800 opacity-35" : "bg-slate-100 opacity-35"}`}>
                    <span className="text-xl">{b.icon}</span>
                    <span className={`text-xs font-semibold leading-tight ${dark ? "text-slate-300" : "text-slate-600"}`}>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trip History */}
            <div className={`rounded-2xl border p-5 ${card}`}>
              <h3 className={`text-sm font-black mb-4 ${dark ? "text-white" : "text-slate-900"}`}>✈️ My Trips</h3>
              <div className="flex flex-col gap-3">
                {trips.map((t, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
                    <span className="text-2xl">{t.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold truncate ${dark ? "text-white" : "text-slate-900"}`}>{t.dest}</p>
                      <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{t.date}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${t.status==="Completed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>{t.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Panel */}
          <div className="lg:col-span-2">

            {/* ── PROFILE INFO TAB ── */}
            {tab === "info" && (
              <div className={`rounded-2xl border p-6 ${card}`}>
                <h2 className={`text-lg font-black mb-6 ${dark ? "text-white" : "text-slate-900"}`}>Profile Information</h2>
                <form onSubmit={handleSave} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-xs font-bold ${lbl}`}>Full Name</label>
                      <input type="text" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} className={iCls} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-xs font-bold ${lbl}`}>Email</label>
                      <input type="email" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))} className={iCls} />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-xs font-bold ${lbl}`}>Phone</label>
                      <input type="tel" value={form.phone} onChange={e => setForm(f=>({...f,phone:e.target.value}))} className={iCls} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-xs font-bold ${lbl}`}>Passport No.</label>
                      <input type="text" value={form.passport} onChange={e => setForm(f=>({...f,passport:e.target.value}))} className={iCls} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={`text-xs font-bold ${lbl}`}>Bio</label>
                    <textarea rows={3} value={form.bio} onChange={e => setForm(f=>({...f,bio:e.target.value}))} className={`${iCls} resize-none`} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={`text-xs font-bold ${lbl}`}>Country</label>
                    <select value={form.country} onChange={e => setForm(f=>({...f,country:e.target.value}))} className={`${iCls} cursor-pointer`}>
                      {["United States","United Kingdom","Canada","Australia","Germany","France","Japan","India","Pakistan","Brazil","Other"].map(c=><option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <button type="submit" className={`w-full py-3.5 font-black rounded-xl border-0 cursor-pointer transition-all duration-300 ${saved ? "bg-green-500 text-white" : "bg-sky-600 hover:bg-sky-700 text-white hover:shadow-lg"}`}>
                    {saved ? "✓ Changes Saved!" : "Save Changes"}
                  </button>
                </form>
              </div>
            )}

            {/* ── SECURITY TAB ── */}
            {tab === "security" && (
              <div className={`rounded-2xl border p-6 ${card}`}>
                <h2 className={`text-lg font-black mb-6 ${dark ? "text-white" : "text-slate-900"}`}>Security Settings 🔒</h2>
                <div className="flex flex-col gap-4">
                  {[
                    { icon:"🔑", title:"Change Password",          desc:"Update your password regularly",                btn:"Change",  btnC:"bg-sky-600 hover:bg-sky-700"     },
                    { icon:"📱", title:"Two-Factor Auth",           desc:"Add extra security to your account",            btn:"Enable",  btnC:"bg-green-600 hover:bg-green-700"  },
                    { icon:"💻", title:"Active Sessions",           desc:"3 devices currently logged in",                 btn:"Manage",  btnC:"bg-slate-600 hover:bg-slate-700"  },
                    { icon:"🔔", title:"Login Notifications",       desc:"Get alerts for new logins",                     btn:"Turn On", btnC:"bg-sky-600 hover:bg-sky-700"     },
                    { icon:"🗑️", title:"Delete Account",           desc:"Permanently remove your account",               btn:"Delete",  btnC:"bg-red-500 hover:bg-red-600"     },
                  ].map((s, i) => (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-xl ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{s.icon}</span>
                        <div>
                          <p className={`text-sm font-bold ${dark ? "text-white" : "text-slate-900"}`}>{s.title}</p>
                          <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{s.desc}</p>
                        </div>
                      </div>
                      <button className={`px-3 py-1.5 ${s.btnC} text-white text-xs font-black rounded-lg border-0 cursor-pointer transition-colors duration-200`}>{s.btn}</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── APPEARANCE TAB — Dark/Light Mode ── */}
            {tab === "appearance" && (
              <div className={`rounded-2xl border p-6 ${card}`}>
                <h2 className={`text-lg font-black mb-6 ${dark ? "text-white" : "text-slate-900"}`}>🎨 Appearance & Theme</h2>

                {/* Toggle */}
                <div className={`rounded-2xl p-6 mb-6 ${dark ? "bg-slate-800" : "bg-sky-50"}`}>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className={`text-base font-black ${dark ? "text-white" : "text-slate-900"}`}>{dark ? "🌙 Dark Mode Active" : "☀️ Light Mode Active"}</p>
                      <p className={`text-sm mt-1 ${dark ? "text-slate-400" : "text-slate-600"}`}>{dark ? "Easy on the eyes, perfect for night browsing" : "Clean, bright interface for daytime use"}</p>
                    </div>
                    {/* Toggle Switch */}
                    <button onClick={toggle} className={`relative w-16 h-8 rounded-full border-0 cursor-pointer transition-all duration-300 shadow-inner ${dark ? "bg-sky-600" : "bg-slate-300"}`}>
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center text-xs ${dark ? "left-9 text-slate-800" : "left-1 text-yellow-500"}`}>
                        {dark ? "🌙" : "☀️"}
                      </div>
                    </button>
                  </div>

                  {/* Theme Preview Cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => dark && toggle()}
                      className={`rounded-xl p-4 border-2 cursor-pointer transition-all duration-200 text-left ${!dark ? "border-sky-500 shadow-lg shadow-sky-500/20" : "border-transparent hover:border-slate-600"} ${dark ? "bg-slate-700" : "bg-white"}`}>
                      <div className="w-full h-14 rounded-lg bg-gradient-to-br from-white to-slate-100 border border-slate-200 mb-3 flex items-center justify-center gap-1">
                        <div className="w-8 h-2 bg-slate-200 rounded" />
                        <div className="w-5 h-2 bg-sky-400 rounded" />
                      </div>
                      <p className={`text-xs font-black ${!dark ? "text-sky-600" : "text-slate-400"}`}>☀️ Light Mode {!dark && "✓ Active"}</p>
                    </button>

                    <button onClick={() => !dark && toggle()}
                      className={`rounded-xl p-4 border-2 cursor-pointer transition-all duration-200 text-left ${dark ? "border-sky-500 shadow-lg shadow-sky-500/20" : "border-transparent hover:border-slate-300"} ${dark ? "bg-slate-700" : "bg-slate-100"}`}>
                      <div className="w-full h-14 rounded-lg bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-700 mb-3 flex items-center justify-center gap-1">
                        <div className="w-8 h-2 bg-slate-700 rounded" />
                        <div className="w-5 h-2 bg-sky-500 rounded" />
                      </div>
                      <p className={`text-xs font-black ${dark ? "text-sky-400" : "text-slate-500"}`}>🌙 Dark Mode {dark && "✓ Active"}</p>
                    </button>
                  </div>
                </div>

                {/* Preferences */}
                <h3 className={`text-sm font-black mb-4 ${dark ? "text-white" : "text-slate-900"}`}>Other Preferences</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { label:"Compact Navigation",    desc:"Show smaller navbar"          },
                    { label:"Animations",            desc:"Enable smooth transitions"    },
                    { label:"Email Notifications",   desc:"Receive travel deal alerts"   },
                    { label:"Language: English",     desc:"Change display language"      },
                  ].map((pref, i) => (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-xl ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
                      <div>
                        <p className={`text-sm font-bold ${dark ? "text-white" : "text-slate-900"}`}>{pref.label}</p>
                        <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{pref.desc}</p>
                      </div>
                      <div className={`w-10 h-5 rounded-full cursor-pointer transition-colors duration-200 ${i % 2 === 0 ? "bg-sky-500" : dark ? "bg-slate-700" : "bg-slate-300"}`} />
                    </div>
                  ))}
                </div>

                <p className={`text-xs text-center mt-5 ${dark ? "text-slate-600" : "text-slate-400"}`}>
                  Theme preference is saved automatically to your browser
                </p>
              </div>
            )}

          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
