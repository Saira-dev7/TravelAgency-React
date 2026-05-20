import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const bookings = [
  { id:"#TH-001", pkg:"Maldives Paradise",    dest:"Maldives",     date:"Jun 15, 2024", dur:"7 Days",  price:"$2,500", status:"Confirmed",   sc:"bg-green-100 text-green-700"  },
  { id:"#TH-002", pkg:"Swiss Alps Adventure", dest:"Switzerland",  date:"Jul 20, 2024", dur:"10 Days", price:"$3,200", status:"In Progress", sc:"bg-blue-100 text-blue-700"    },
  { id:"#TH-003", pkg:"Tokyo City Tour",      dest:"Japan",        date:"Aug 5, 2024",  dur:"5 Days",  price:"$1,800", status:"Pending",     sc:"bg-yellow-100 text-yellow-700"},
  { id:"#TH-004", pkg:"Paris Romance",        dest:"France",       date:"Apr 10, 2024", dur:"6 Days",  price:"$2,900", status:"Completed",   sc:"bg-slate-100 text-slate-700"  },
];

const activity = [
  { icon:"✈️", txt:"Booked Maldives Paradise",          t:"2 hrs ago"  },
  { icon:"⭐", txt:"Reviewed Swiss Alps Adventure",      t:"Yesterday"  },
  { icon:"💳", txt:"Payment confirmed #TH-002",          t:"Dec 18"     },
  { icon:"📦", txt:"Tokyo tour documents sent",          t:"Dec 15"     },
  { icon:"❤️", txt:"Saved Paris Romance to wishlist",   t:"Dec 12"     },
];

export default function Dashboard() {
  const { dark } = useTheme();
  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const thBg = dark ? "bg-slate-800 text-slate-400" : "bg-slate-50 text-slate-500";
  const td   = dark ? "border-slate-800 text-slate-300" : "border-slate-100 text-slate-600";

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className={`text-3xl font-black ${dark ? "text-white" : "text-slate-900"}`}>My Dashboard</h1>
            <p className={`text-sm mt-1 ${dark ? "text-slate-500" : "text-slate-500"}`}>Welcome back, John Doe 👋</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white text-lg font-black shadow-lg">JD</div>
            <div>
              <p className={`text-sm font-black ${dark ? "text-white" : "text-slate-900"}`}>John Doe</p>
              <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>Premium Traveler ✨</p>
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { l:"Active Bookings", v:"3",       icon:"✈️", grad:"from-sky-500 to-blue-600"     },
            { l:"Trips Completed", v:"12",      icon:"✅", grad:"from-green-500 to-emerald-600" },
            { l:"Loyalty Points",  v:"2,450",   icon:"⭐", grad:"from-yellow-500 to-orange-500" },
            { l:"Total Spent",     v:"$15,240", icon:"💰", grad:"from-purple-500 to-indigo-600" },
          ].map((s, i) => (
            <div key={i} className={`rounded-2xl border p-6 ${card}`}>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.grad} flex items-center justify-center text-xl mb-4 shadow-md`}>{s.icon}</div>
              <p className={`text-2xl font-black mb-1 ${dark ? "text-white" : "text-slate-900"}`}>{s.v}</p>
              <p className={`text-xs font-medium ${dark ? "text-slate-500" : "text-slate-500"}`}>{s.l}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Bookings Table */}
          <div className={`lg:col-span-2 rounded-2xl border overflow-hidden ${card}`}>
            <div className={`px-6 py-5 border-b flex justify-between items-center ${dark ? "border-slate-800" : "border-slate-100"}`}>
              <h2 className={`text-base font-black ${dark ? "text-white" : "text-slate-900"}`}>My Bookings</h2>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${dark ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"}`}>{bookings.length} total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={thBg}>
                  <tr>{["ID","Package","Destination","Date","Price","Status"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {bookings.map((b, i) => (
                    <tr key={i} className={`border-b last:border-0 ${td} hover:${dark?"bg-slate-800":"bg-slate-50"} transition-colors duration-150`}>
                      <td className="px-4 py-3.5 text-xs font-mono font-black text-sky-500">{b.id}</td>
                      <td className="px-4 py-3.5 text-sm font-semibold">{b.pkg}</td>
                      <td className="px-4 py-3.5 text-xs">{b.dest}</td>
                      <td className="px-4 py-3.5 text-xs">{b.date}</td>
                      <td className="px-4 py-3.5 text-sm font-black">{b.price}</td>
                      <td className="px-4 py-3.5"><span className={`px-2.5 py-1 rounded-full text-xs font-bold ${b.sc}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity */}
          <div className={`rounded-2xl border overflow-hidden ${card}`}>
            <div className={`px-6 py-5 border-b ${dark ? "border-slate-800" : "border-slate-100"}`}>
              <h2 className={`text-base font-black ${dark ? "text-white" : "text-slate-900"}`}>Recent Activity</h2>
            </div>
            <div className="p-5 flex flex-col gap-4">
              {activity.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0 ${dark ? "bg-slate-800" : "bg-slate-100"}`}>{a.icon}</div>
                  <div>
                    <p className={`text-sm font-semibold leading-snug ${dark ? "text-slate-200" : "text-slate-700"}`}>{a.txt}</p>
                    <p className={`text-xs mt-0.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>{a.t}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon:"✈️", l:"Book a Tour",   to:"/services", g:"from-sky-500 to-blue-600"     },
            { icon:"❤️", l:"Wishlist",      to:"/cart",     g:"from-pink-500 to-rose-600"    },
            { icon:"⭐", l:"Write Review",  to:"/reviews",  g:"from-yellow-500 to-orange-500" },
            { icon:"👤", l:"Edit Profile",  to:"/profile",  g:"from-green-500 to-emerald-600" },
          ].map((a, i) => (
            <a key={i} href={a.to} className={`flex flex-col items-center gap-3 p-5 rounded-2xl bg-gradient-to-br ${a.g} text-white no-underline hover:-translate-y-1 hover:shadow-lg transition-all duration-300`}>
              <span className="text-3xl">{a.icon}</span>
              <span className="text-sm font-black">{a.l}</span>
            </a>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
