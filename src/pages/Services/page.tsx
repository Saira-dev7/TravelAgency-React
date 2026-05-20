import { useState } from "react";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const allPackages = [
  { id:1,  name:"Maldives Paradise",      cat:"Beach",    emoji:"🏝️", price:2500, rating:4.9, reviews:324, dur:"7 Days",  inc:["5-star resort","All meals","Snorkeling","Airport transfer"],           badge:"Best Seller" },
  { id:2,  name:"Swiss Alps Adventure",   cat:"Mountain", emoji:"🏔️", price:3200, rating:4.8, reviews:218, dur:"10 Days", inc:["4-star hotel","Ski pass","Guided hikes","Cable car rides"],               badge:"Popular"     },
  { id:3,  name:"Tokyo City Explorer",    cat:"City",     emoji:"🗼",  price:1800, rating:4.7, reviews:156, dur:"5 Days",  inc:["Central hotel","Metro card","Temple tours","Food tours"],                  badge:"New"         },
  { id:4,  name:"Patagonia Expedition",   cat:"Adventure",emoji:"🌄",  price:4100, rating:4.9, reviews:89,  dur:"12 Days", inc:["Eco lodge","All meals","Expert guides","Gear included"],                   badge:"Hot"         },
  { id:5,  name:"Bora Bora Getaway",      cat:"Beach",    emoji:"🌊",  price:3800, rating:4.8, reviews:201, dur:"8 Days",  inc:["Overwater bungalow","Breakfast","Boat tours","Diving"],                    badge:""            },
  { id:6,  name:"Paris Romance",          cat:"City",     emoji:"🗽",  price:2900, rating:4.7, reviews:312, dur:"6 Days",  inc:["Boutique hotel","Breakfast","Eiffel tour","River cruise"],                 badge:"Popular"     },
  { id:7,  name:"Nepal Himalayan Trek",   cat:"Mountain", emoji:"⛰️", price:2200, rating:4.8, reviews:145, dur:"14 Days", inc:["Teahouse stays","All meals","Sherpa guide","Permit included"],              badge:""            },
  { id:8,  name:"African Safari",         cat:"Adventure",emoji:"🦁",  price:3500, rating:4.9, reviews:267, dur:"8 Days",  inc:["Safari lodge","All meals","Game drives","Bush walks"],                     badge:"Best Seller" },
  { id:9,  name:"Bali Tropical Haven",    cat:"Beach",    emoji:"🌺",  price:1600, rating:4.6, reviews:389, dur:"7 Days",  inc:["Villa stay","Breakfast","Temple tours","Cooking class"],                   badge:""            },
  { id:10, name:"New York City Break",    cat:"City",     emoji:"🗽",  price:2100, rating:4.7, reviews:445, dur:"4 Days",  inc:["Manhattan hotel","Metro card","Statue of Liberty","Broadway show"],        badge:"New"         },
  { id:11, name:"Amazon Rainforest",      cat:"Adventure",emoji:"🌿",  price:2800, rating:4.8, reviews:112, dur:"10 Days", inc:["Jungle lodge","All meals","Expert guides","Canoe tours"],                  badge:""            },
  { id:12, name:"Greek Island Hopping",   cat:"Beach",    emoji:"🏛️", price:2600, rating:4.7, reviews:278, dur:"9 Days",  inc:["Boutique hotels","Breakfast","Ferry passes","Sunset cruise"],              badge:"Popular"     },
];

const cats = ["All","Beach","Mountain","City","Adventure"];
const plans = [
  { feature:"Duration",         basic:"Up to 5 days",  standard:"5–10 days",  premium:"Custom"       },
  { feature:"Accommodation",    basic:"3-star",         standard:"4-star",     premium:"5-star luxury" },
  { feature:"Guide Service",    basic:"Group",          standard:"Dedicated",  premium:"Personal"      },
  { feature:"Meals",            basic:"Breakfast only", standard:"Half board", premium:"Full board"    },
  { feature:"Travel Insurance", basic:"Basic",          standard:"Standard",   premium:"Comprehensive" },
  { feature:"24/7 Support",     basic:"Email",          standard:"Phone+Email",premium:"Dedicated"     },
  { feature:"Price Range",      basic:"$500–$1,500",    standard:"$1,500–$3K", premium:"$3,000+"       },
];

export default function Services() {
  const { dark } = useTheme();
  const [cat, setCat]           = useState("All");
  const [search, setSearch]     = useState("");
  const [sort, setSort]         = useState("default");
  const [modal, setModal]       = useState<typeof allPackages[0] | null>(null);
  const [booked, setBooked]     = useState<number[]>([]);
  const [bForm, setBForm]       = useState({ name:"", email:"", date:"", travelers:1 });

  let filtered = allPackages.filter(p =>
    (cat === "All" || p.cat === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  if (sort === "price-asc")  filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a,b) => b.price - a.price);
  if (sort === "rating")     filtered = [...filtered].sort((a,b) => b.rating - a.rating);

  const submitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Booking confirmed!\n${modal?.name}\nName: ${bForm.name}\nDate: ${bForm.date}`);
    setBooked(b => [...b, modal!.id]);
    setModal(null);
    setBForm({ name:"", email:"", date:"", travelers:1 });
  };

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";
  const iCls = `px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 w-full ${inp}`;

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-5">

        {/* Hero */}
        <section className={`rounded-3xl mb-12 px-8 py-20 text-center relative overflow-hidden ${dark ? "bg-gradient-to-br from-sky-950 via-slate-950 to-blue-950" : "bg-gradient-to-br from-sky-50 via-white to-blue-50"}`}>
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,#0284c7_1px,transparent_1px)] bg-[size:32px_32px]" />
          <h1 className={`text-4xl lg:text-5xl font-black mb-3 relative ${dark ? "text-white" : "text-slate-900"}`}>
            All Travel Packages ✈️
          </h1>
          <p className={`text-lg max-w-xl mx-auto relative ${dark ? "text-slate-400" : "text-slate-600"}`}>
            {allPackages.length} curated experiences across {cats.length - 1} categories
          </p>
        </section>

        {/* Filters Bar */}
        <div className={`rounded-2xl border p-5 mb-8 flex flex-wrap gap-4 items-end ${card}`}>
          <div className="flex flex-col gap-1.5 flex-1 min-w-48">
            <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Search</label>
            <input type="text" placeholder="Search destinations..." value={search} onChange={e => setSearch(e.target.value)}
              className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 ${inp}`} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Sort By</label>
            <select value={sort} onChange={e => setSort(e.target.value)}
              className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-sky-500 cursor-pointer transition-all duration-200 ${inp}`}>
              <option value="default">Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold border-0 cursor-pointer transition-all duration-200 ${cat===c ? "bg-sky-600 text-white shadow-lg shadow-sky-500/25" : dark ? "bg-slate-800 text-slate-400 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className={`text-sm mb-6 ${dark ? "text-slate-500" : "text-slate-500"}`}>
          Showing <strong className={dark ? "text-white" : "text-slate-900"}>{filtered.length}</strong> packages
        </p>

        {/* Packages Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
          {filtered.map(pkg => (
            <div key={pkg.id} className={`rounded-2xl border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${card}`}>
              <div className={`relative h-44 flex items-center justify-center text-7xl ${dark ? "bg-slate-800" : "bg-slate-50"} overflow-hidden`}>
                <span className="group-hover:scale-110 transition-transform duration-500 inline-block">{pkg.emoji}</span>
                {pkg.badge && (
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-black text-white ${pkg.badge==="Best Seller"?"bg-sky-500":pkg.badge==="Hot"?"bg-orange-500":pkg.badge==="New"?"bg-green-500":"bg-purple-500"}`}>
                    {pkg.badge}
                  </span>
                )}
                <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold ${dark ? "bg-slate-700 text-slate-300" : "bg-white text-slate-600"} shadow`}>
                  ⏱ {pkg.dur}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${dark ? "bg-slate-800 text-sky-400" : "bg-sky-50 text-sky-600"}`}>{pkg.cat}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 text-xs">⭐</span>
                    <span className={`text-xs font-bold ${dark ? "text-slate-300" : "text-slate-700"}`}>{pkg.rating}</span>
                    <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>({pkg.reviews})</span>
                  </div>
                </div>
                <h3 className={`text-sm font-black my-2 leading-snug ${dark ? "text-white" : "text-slate-900"}`}>{pkg.name}</h3>
                <ul className="flex flex-col gap-0.5 mb-3">
                  {pkg.inc.slice(0,2).map((item, i) => (
                    <li key={i} className={`text-xs flex items-center gap-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>
                      <span className="text-green-500">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-lg font-black ${dark ? "text-white" : "text-slate-900"}`}>${pkg.price.toLocaleString()}</span>
                    <span className={`text-xs ml-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>/person</span>
                  </div>
                  <button onClick={() => setModal(pkg)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border-0 cursor-pointer transition-all duration-200 ${booked.includes(pkg.id) ? "bg-green-500 text-white" : "bg-sky-600 hover:bg-sky-700 text-white"}`}>
                    {booked.includes(pkg.id) ? "✓ Booked" : "Book Now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <h2 className={`text-2xl font-black mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Plan Comparison</h2>
        <div className="w-full overflow-x-auto rounded-2xl shadow-md mb-12">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-black uppercase text-white bg-sky-600">Feature</th>
                <th className="px-4 py-3 text-left text-xs font-black uppercase text-white bg-sky-600">Basic</th>
                <th className="px-4 py-3 text-left text-xs font-black uppercase text-white bg-sky-700">Standard</th>
                <th className="px-4 py-3 text-left text-xs font-black uppercase text-white bg-sky-800">Premium ✨</th>
              </tr>
            </thead>
            <tbody className={dark ? "bg-slate-900" : "bg-white"}>
              {plans.map((r, i) => (
                <tr key={i} className={`border-b last:border-0 transition-colors duration-150 ${dark ? "border-slate-800 hover:bg-slate-800" : "border-slate-100 hover:bg-slate-50"} ${i%2===1 ? dark?"bg-slate-800/40":"bg-slate-50/60" : ""}`}>
                  <td className={`px-4 py-3 text-sm font-black ${dark ? "text-slate-300" : "text-slate-800"}`}>{r.feature}</td>
                  <td className={`px-4 py-3 text-sm ${dark ? "text-slate-400" : "text-slate-600"}`}>{r.basic}</td>
                  <td className={`px-4 py-3 text-sm ${dark ? "text-slate-400" : "text-slate-600"}`}>{r.standard}</td>
                  <td className="px-4 py-3 text-sm font-bold text-sky-500">{r.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={e => { if(e.target===e.currentTarget) setModal(null); }}>
          <div className={`rounded-3xl p-8 w-full max-w-md shadow-2xl ${dark ? "bg-slate-900" : "bg-white"}`}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="text-4xl mb-2">{modal.emoji}</div>
                <h2 className={`text-xl font-black ${dark ? "text-white" : "text-slate-900"}`}>{modal.name}</h2>
                <p className="text-sky-500 font-black">${modal.price.toLocaleString()} per person</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {modal.inc.map((item, i) => (
                    <span key={i} className={`text-xs px-2 py-0.5 rounded-full ${dark ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-600"}`}>✓ {item}</span>
                  ))}
                </div>
              </div>
              <button onClick={() => setModal(null)} className={`w-9 h-9 flex items-center justify-center rounded-xl border-0 cursor-pointer text-xl transition-colors duration-200 ${dark ? "bg-slate-800 text-slate-400 hover:text-white" : "bg-slate-100 text-slate-400 hover:text-slate-700"}`}>✕</button>
            </div>
            <form onSubmit={submitBooking} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Full Name *</label>
                <input type="text" required placeholder="John Doe" value={bForm.name} onChange={e => setBForm(b=>({...b,name:e.target.value}))} className={iCls} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Email *</label>
                <input type="email" required placeholder="you@example.com" value={bForm.email} onChange={e => setBForm(b=>({...b,email:e.target.value}))} className={iCls} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Travel Date *</label>
                  <input type="date" required value={bForm.date} onChange={e => setBForm(b=>({...b,date:e.target.value}))} className={iCls} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Travelers</label>
                  <input type="number" min={1} value={bForm.travelers} onChange={e => setBForm(b=>({...b,travelers:Number(e.target.value)}))} className={iCls} />
                </div>
              </div>
              <div className={`p-3 rounded-xl ${dark ? "bg-slate-800" : "bg-sky-50"}`}>
                <p className={`text-xs font-bold ${dark ? "text-slate-300" : "text-slate-700"}`}>
                  Total: <span className="text-sky-500 text-base">${(modal.price * bForm.travelers).toLocaleString()}</span>
                </p>
              </div>
              <button type="submit" className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg mt-1">
                Confirm Booking ✈️
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
