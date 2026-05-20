import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../App";

const navLinks = [
  { to: "/",          label: "Home"     },
  { to: "/services",  label: "Services" },
  { to: "/dashboard", label: "Dashboard"},
  { to: "/about",     label: "About"    },
  { to: "/reviews",   label: "Reviews"  },
  { to: "/cart",      label: "Cart"     },
  { to: "/stock",     label: "Stock"    },
  { to: "/contact",   label: "Contact"  },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  const isActive = (p: string) =>
    loc.pathname === p
      ? "text-sky-500 font-bold"
      : dark ? "text-slate-300 hover:text-sky-400" : "text-slate-600 hover:text-sky-600";

  return (
    <nav className={`sticky top-0 z-50 border-b shadow-sm transition-colors duration-300 ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 no-underline group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white font-black text-base shadow-md">✈</div>
            <span className={`text-lg font-black ${dark ? "text-white" : "text-slate-900"}`}>Travel<span className="text-sky-500">Hub</span></span>
          </Link>

          {/* Desktop */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} className={`text-sm no-underline transition-colors duration-200 ${isActive(l.to)}`}>{l.label}</Link>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button onClick={toggle} className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg border-0 cursor-pointer transition-all duration-200 ${dark ? "bg-slate-800 hover:bg-slate-700 text-yellow-400" : "bg-slate-100 hover:bg-slate-200 text-slate-600"}`}>
              {dark ? "☀️" : "🌙"}
            </button>

            <Link to="/profile" className="no-underline">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white text-xs font-black">JD</div>
            </Link>

            <Link to="/login" className="hidden sm:block px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-xl no-underline transition-colors duration-200">Login</Link>

            <button onClick={() => setOpen(!open)} className={`xl:hidden w-9 h-9 flex items-center justify-center rounded-xl border-0 cursor-pointer transition-colors duration-200 ${dark ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-800"}`}>
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className={`xl:hidden pb-4 pt-2 border-t ${dark ? "border-slate-800" : "border-slate-100"}`}>
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className={`block py-2.5 px-3 rounded-xl mb-1 text-sm font-medium no-underline transition-colors duration-200 ${isActive(l.to)} ${dark ? "hover:bg-slate-800" : "hover:bg-slate-50"}`}>
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-3 px-3">
              <Link to="/login"    onClick={() => setOpen(false)} className="flex-1 py-2.5 bg-sky-600 text-white text-sm font-bold rounded-xl text-center no-underline">Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className={`flex-1 py-2.5 text-sm font-bold rounded-xl text-center no-underline border ${dark ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-700"}`}>Register</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
