import { useState } from "react";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const reviews = [
  { id:1, name:"Sarah Johnson",  avatar:"👩‍💼", rating:5, pkg:"Maldives Paradise",    date:"Dec 15, 2024", txt:"Absolutely perfect trip! The resort was stunning and the TravelHub team handled everything flawlessly. Will definitely book again!", helpful:34, verified:true  },
  { id:2, name:"Marcus Chen",    avatar:"👨‍💻", rating:4, pkg:"Swiss Alps Adventure",  date:"Dec 10, 2024", txt:"Incredible experience! The mountain views were breathtaking. The only issue was a minor delay at the ski resort, but staff resolved it quickly.", helpful:21, verified:true  },
  { id:3, name:"Emily Davis",    avatar:"👩‍🎨", rating:5, pkg:"Tokyo City Tour",       date:"Dec 5, 2024",  txt:"Tokyo blew my mind! Every detail was planned perfectly — the food tours, the temple visits, the hidden gems only locals know.", helpful:45, verified:true  },
  { id:4, name:"James Wilson",   avatar:"👨‍🍳", rating:3, pkg:"Paris Romance",         date:"Nov 28, 2024", txt:"Paris was beautiful of course, but the hotel didn't match the photos. TravelHub resolved the issue and gave us an upgrade which was appreciated.", helpful:12, verified:false },
  { id:5, name:"Priya Patel",    avatar:"👩‍🔬", rating:5, pkg:"African Safari",        date:"Nov 20, 2024", txt:"Life-changing experience. Seeing the Big Five in their natural habitat left me speechless. The safari guides were absolutely phenomenal.", helpful:67, verified:true  },
  { id:6, name:"Alex Torres",    avatar:"🧑‍🎓", rating:4, pkg:"Patagonia Expedition",  date:"Nov 15, 2024", txt:"Challenging but so rewarding. The guides were experienced and the landscapes were like nothing I've ever seen. Highly recommended for adventurers.", helpful:29, verified:true  },
];

const breakdown = [
  { stars:5, count:72, pct:72 },
  { stars:4, count:18, pct:18 },
  { stars:3, count:6,  pct:6  },
  { stars:2, count:2,  pct:2  },
  { stars:1, count:2,  pct:2  },
];

export default function Reviews() {
  const { dark } = useTheme();
  const [filter, setFilter] = useState(0);
  const [helpful, setHelpful] = useState<number[]>([]);
  const [form, setForm] = useState({ pkg:"", rating:5, name:"", txt:"" });
  const [submitted, setSubmitted] = useState(false);

  const filtered = filter === 0 ? reviews : reviews.filter(r => r.rating === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.pkg || !form.name || !form.txt) { alert("Please fill all fields!"); return; }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ pkg:"", rating:5, name:"", txt:"" });
  };

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="text-center mb-12">
          <h1 className={`text-4xl font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Traveler Reviews ⭐</h1>
          <p className={`${dark ? "text-slate-500" : "text-slate-500"}`}>Real experiences from real adventurers</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left */}
          <div className="flex flex-col gap-6">
            {/* Rating Summary */}
            <div className={`rounded-2xl border p-6 text-center ${card}`}>
              <div className="text-7xl font-black text-sky-500 mb-1">4.8</div>
              <div className="flex justify-center gap-0.5 mb-2">
                {"⭐⭐⭐⭐⭐".split("").map((s,i) => <span key={i}>{s}</span>)}
              </div>
              <p className={`text-sm ${dark ? "text-slate-500" : "text-slate-500"}`}>Based on {reviews.length} reviews</p>
              <div className="flex flex-col gap-2 mt-5">
                {breakdown.map(r => (
                  <div key={r.stars} className="flex items-center gap-2">
                    <span className={`text-xs w-6 text-right ${dark ? "text-slate-400" : "text-slate-500"}`}>{r.stars}★</span>
                    <div className={`flex-1 h-2 rounded-full overflow-hidden ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
                      <div className="h-full bg-yellow-400 rounded-full" style={{ width:`${r.pct}%` }} />
                    </div>
                    <span className={`text-xs w-6 ${dark ? "text-slate-500" : "text-slate-400"}`}>{r.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Write Review */}
            <div className={`rounded-2xl border p-6 ${card}`}>
              <h3 className={`text-base font-black mb-4 ${dark ? "text-white" : "text-slate-900"}`}>✍️ Write a Review</h3>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3">🎉</div>
                  <p className="text-green-500 font-black">Review published!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input type="text" placeholder="Package name" value={form.pkg} onChange={e => setForm(f => ({...f, pkg:e.target.value}))}
                    className={`px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-sky-500 transition-all duration-200 ${inp}`} />
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Rating:</span>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <button key={s} type="button" onClick={() => setForm(f => ({...f, rating:s}))}
                          className={`text-2xl border-0 bg-transparent cursor-pointer p-0 transition-transform duration-100 hover:scale-125 ${s <= form.rating ? "text-yellow-400" : dark ? "text-slate-700" : "text-slate-300"}`}>★</button>
                      ))}
                    </div>
                  </div>
                  <input type="text" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({...f, name:e.target.value}))}
                    className={`px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-sky-500 transition-all duration-200 ${inp}`} />
                  <textarea placeholder="Share your experience..." rows={4} value={form.txt} onChange={e => setForm(f => ({...f, txt:e.target.value}))}
                    className={`px-3 py-2.5 rounded-xl border text-sm resize-none focus:outline-none focus:border-sky-500 transition-all duration-200 ${inp}`} />
                  <button type="submit" className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl border-0 cursor-pointer transition-colors duration-200">
                    Submit Review →
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Reviews */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex gap-2 flex-wrap">
              {[{l:"All",v:0},{l:"5★",v:5},{l:"4★",v:4},{l:"3★",v:3},{l:"1-2★",v:2}].map(f => (
                <button key={f.v} onClick={() => setFilter(f.v)}
                  className={`px-4 py-2 rounded-full text-sm font-bold border-0 cursor-pointer transition-all duration-200 ${filter===f.v ? "bg-sky-600 text-white shadow-lg" : dark ? "bg-slate-800 text-slate-400 hover:bg-slate-700" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                  {f.l}
                </button>
              ))}
            </div>

            {filtered.map(r => (
              <div key={r.id} className={`rounded-2xl border p-6 hover:shadow-md transition-all duration-200 ${card}`}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${dark ? "bg-slate-800" : "bg-slate-100"}`}>{r.avatar}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-black ${dark ? "text-white" : "text-slate-900"}`}>{r.name}</span>
                        {r.verified && <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">✓ Verified</span>}
                      </div>
                      <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{r.date}</span>
                    </div>
                  </div>
                  <div className="flex text-yellow-400 text-sm">
                    {"★".repeat(r.rating)}
                    <span className={dark ? "text-slate-700" : "text-slate-200"}>{"★".repeat(5-r.rating)}</span>
                  </div>
                </div>
                <p className="text-xs font-bold text-sky-500 mb-2">✈️ {r.pkg}</p>
                <p className={`text-sm leading-relaxed mb-4 ${dark ? "text-slate-400" : "text-slate-600"}`}>{r.txt}</p>
                <button onClick={() => setHelpful(h => h.includes(r.id) ? h.filter(x=>x!==r.id) : [...h, r.id])}
                  className={`text-xs border-0 bg-transparent cursor-pointer font-bold transition-colors duration-200 ${helpful.includes(r.id) ? "text-sky-500" : dark ? "text-slate-500 hover:text-slate-300" : "text-slate-400 hover:text-slate-600"}`}>
                  👍 Helpful ({r.helpful + (helpful.includes(r.id) ? 1 : 0)})
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
