import { Link } from "react-router-dom";
import { useTheme } from "../../App";

export default function Footer() {
  const { dark } = useTheme();
  const col = (title: string, items: { label: string; to: string }[]) => (
    <div className="flex flex-col gap-3">
      <h3 className={`text-xs font-black uppercase tracking-widest mb-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>{title}</h3>
      {items.map(i => (
        <Link key={i.to} to={i.to} className={`text-sm no-underline transition-colors duration-200 ${dark ? "text-slate-400 hover:text-sky-400" : "text-slate-500 hover:text-sky-600"}`}>{i.label}</Link>
      ))}
    </div>
  );

  return (
    <footer className={`border-t mt-20 transition-colors duration-300 ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 no-underline">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white font-black">✈</div>
              <span className={`text-lg font-black ${dark ? "text-white" : "text-slate-900"}`}>Travel<span className="text-sky-500">Hub</span></span>
            </Link>
            <p className={`text-sm leading-relaxed max-w-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>
              Your trusted travel partner. Discover amazing destinations, book tours, and create unforgettable memories worldwide.
            </p>
            <div className="flex gap-2">
              {["🐦 Twitter", "📘 Facebook", "📸 Instagram"].map((s, i) => (
                <a key={i} href="#" className={`px-3 py-1.5 rounded-lg text-xs font-semibold no-underline transition-colors duration-200 ${dark ? "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>{s}</a>
              ))}
            </div>
          </div>

          {col("Explore",  [{ label:"Home",      to:"/"         }, { label:"Services",  to:"/services"  }, { label:"Dashboard", to:"/dashboard" }, { label:"Reviews",   to:"/reviews"   }])}
          {col("Company",  [{ label:"About Us",  to:"/about"    }, { label:"Our Team",  to:"/about"     }, { label:"Contact",   to:"/contact"   }, { label:"Stock",     to:"/stock"     }])}
          {col("Account",  [{ label:"My Profile",to:"/profile"  }, { label:"Login",     to:"/login"     }, { label:"Register",  to:"/register"  }, { label:"Cart",      to:"/cart"      }])}
        </div>

        <div className={`mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4 ${dark ? "border-slate-800" : "border-slate-100"}`}>
          <p className={`text-sm ${dark ? "text-slate-600" : "text-slate-400"}`}>© 2024 TravelHub. All rights reserved.</p>
          <div className="flex gap-3">
            {["🔒 Secure", "✅ Trusted", "🌍 Global"].map((t, i) => (
              <span key={i} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${dark ? "bg-slate-800 text-slate-500" : "bg-slate-100 text-slate-400"}`}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
