import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const initCart = [
  { id:1, name:"Maldives Paradise",    emoji:"🏝️", price:2500, travelers:1, date:"Jun 15, 2025", cat:"Beach"    },
  { id:2, name:"Swiss Alps Adventure", emoji:"🏔️", price:3200, travelers:2, date:"Jul 20, 2025", cat:"Mountain" },
  { id:3, name:"Tokyo City Tour",      emoji:"🗼",  price:1800, travelers:1, date:"Aug 5, 2025",  cat:"City"     },
];

export default function Cart() {
  const { dark } = useTheme();
  const [items, setItems] = useState(initCart);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [applied, setApplied] = useState(false);

  const updateT = (id: number, delta: number) =>
    setItems(prev => prev.map(i => i.id === id ? { ...i, travelers: Math.max(1, i.travelers + delta) } : i));
  const remove = (id: number) => setItems(prev => prev.filter(i => i.id !== id));

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "TRAVEL20") { setDiscount(20); setApplied(true); }
    else alert("Invalid coupon! Try TRAVEL20");
  };

  const subtotal = items.reduce((s, i) => s + i.price * i.travelers, 0);
  const discAmt  = subtotal * (discount / 100);
  const shipping = 0; // free
  const total    = subtotal - discAmt;

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className={`text-3xl font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>My Travel Cart ✈️</h1>
        <p className={`text-sm mb-8 ${dark ? "text-slate-500" : "text-slate-500"}`}>{items.length} package{items.length !== 1 ? "s" : ""} selected</p>

        {items.length === 0 ? (
          <div className={`rounded-3xl border p-16 text-center ${card}`}>
            <div className="text-7xl mb-4">✈️</div>
            <h2 className={`text-xl font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Your cart is empty</h2>
            <p className={`text-sm mb-6 ${dark ? "text-slate-500" : "text-slate-500"}`}>Start exploring and add your dream destinations!</p>
            <Link to="/" className="inline-block px-6 py-3 bg-sky-600 text-white font-bold rounded-xl no-underline hover:bg-sky-700 transition-colors duration-200">Explore Packages →</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {items.map(item => (
                <div key={item.id} className={`rounded-2xl border p-5 flex items-center gap-5 hover:shadow-md transition-all duration-200 ${card}`}>
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 ${dark ? "bg-slate-800" : "bg-slate-100"}`}>{item.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${dark ? "bg-slate-800 text-sky-400" : "bg-sky-50 text-sky-600"}`}>{item.cat}</span>
                    <h3 className={`text-sm font-black mt-1 mb-0.5 truncate ${dark ? "text-white" : "text-slate-900"}`}>{item.name}</h3>
                    <p className={`text-xs mb-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>📅 {item.date}</p>
                    <p className="text-sky-500 font-black text-base">${(item.price * item.travelers).toLocaleString()}</p>
                    <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>${item.price.toLocaleString()} per person</p>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className={`flex items-center gap-2 rounded-xl border p-1 ${dark ? "border-slate-700" : "border-slate-200"}`}>
                      <button onClick={() => updateT(item.id,-1)} className={`w-8 h-8 rounded-lg font-black border-0 cursor-pointer text-lg transition-colors duration-200 ${dark ? "bg-slate-700 text-white hover:bg-slate-600" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>−</button>
                      <span className={`w-8 text-center text-sm font-black ${dark ? "text-white" : "text-slate-900"}`}>{item.travelers}</span>
                      <button onClick={() => updateT(item.id,+1)} className={`w-8 h-8 rounded-lg font-black border-0 cursor-pointer text-lg transition-colors duration-200 ${dark ? "bg-slate-700 text-white hover:bg-slate-600" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>+</button>
                    </div>
                    <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>travelers</span>
                    <button onClick={() => remove(item.id)} className="text-xs text-red-500 hover:text-red-600 font-bold border-0 bg-transparent cursor-pointer">🗑️ Remove</button>
                  </div>
                </div>
              ))}

              {/* Coupon */}
              <div className={`rounded-2xl border p-5 ${card}`}>
                <h3 className={`text-sm font-black mb-3 ${dark ? "text-white" : "text-slate-900"}`}>🎟️ Promo Code</h3>
                <div className="flex gap-2">
                  <input type="text" placeholder='Try "TRAVEL20"' value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} disabled={applied}
                    className={`flex-1 px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 ${inp} ${applied ? "opacity-60" : ""}`} />
                  <button onClick={applyCoupon} disabled={applied}
                    className={`px-5 py-2.5 rounded-xl text-sm font-black border-0 cursor-pointer transition-colors duration-200 ${applied ? "bg-green-500 text-white" : "bg-sky-600 hover:bg-sky-700 text-white"}`}>
                    {applied ? "✓ Applied!" : "Apply"}
                  </button>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className={`rounded-2xl border p-6 h-fit sticky top-24 ${card}`}>
              <h2 className={`text-lg font-black mb-6 ${dark ? "text-white" : "text-slate-900"}`}>Booking Summary</h2>
              <div className="flex flex-col gap-3 mb-6">
                <div className="flex justify-between">
                  <span className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>Subtotal</span>
                  <span className={`text-sm font-bold ${dark ? "text-slate-200" : "text-slate-800"}`}>${subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-green-500">Discount ({discount}%)</span>
                    <span className="text-sm font-bold text-green-500">-${discAmt.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>Service Fee</span>
                  <span className="text-sm font-bold text-green-500">Free 🎉</span>
                </div>
                <div className={`h-px ${dark ? "bg-slate-800" : "bg-slate-100"} my-1`} />
                <div className="flex justify-between items-center">
                  <span className={`text-base font-black ${dark ? "text-white" : "text-slate-900"}`}>Total</span>
                  <span className="text-2xl font-black text-sky-500">${total.toLocaleString()}</span>
                </div>
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-sky-600 to-blue-700 text-white font-black rounded-xl border-0 cursor-pointer hover:from-sky-700 hover:to-blue-800 transition-all duration-300 hover:shadow-lg text-base mb-3">
                Proceed to Checkout →
              </button>
              <Link to="/" className={`block text-center py-3 rounded-xl border text-sm font-bold no-underline transition-all duration-200 ${dark ? "border-slate-700 text-slate-400 hover:bg-slate-800" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                Continue Exploring
              </Link>
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className="text-green-500 text-xs">🔒</span>
                <span className={`text-xs ${dark ? "text-slate-600" : "text-slate-400"}`}>256-bit SSL secure checkout</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
