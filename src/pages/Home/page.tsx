import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const packages = [
  { id:1,  name:"Maldives Paradise",       cat:"Beach",    img:"🏝️",  price:"$2,500", rating:4.9, reviews:324, badge:"Best Seller" },
  { id:2,  name:"Swiss Alps Adventure",    cat:"Mountain", img:"🏔️",  price:"$3,200", rating:4.8, reviews:218, badge:"Popular"     },
  { id:3,  name:"Tokyo City Tour",         cat:"City",     img:"🗼",   price:"$1,800", rating:4.7, reviews:156, badge:"New"         },
  { id:4,  name:"Patagonia Expedition",    cat:"Adventure",img:"🌄",   price:"$4,100", rating:4.9, reviews:89,  badge:"Hot"         },
  { id:5,  name:"Bora Bora Getaway",       cat:"Beach",    img:"🌊",   price:"$3,800", rating:4.8, reviews:201, badge:""            },
  { id:6,  name:"Paris Romance",           cat:"City",     img:"🗽",   price:"$2,900", rating:4.7, reviews:312, badge:"Popular"     },
  { id:7,  name:"Nepal Himalayan Trek",    cat:"Mountain", img:"⛰️",  price:"$2,200", rating:4.8, reviews:145, badge:""            },
  { id:8,  name:"African Safari",          cat:"Adventure",img:"🦁",   price:"$3,500", rating:4.9, reviews:267, badge:"Best Seller" },
];

const cats = ["All","Beach","Mountain","City","Adventure"];
const features = [
  { icon:"🎯", t:"Best Prices",     d:"Competitive rates with no hidden fees"         },
  { icon:"🛡️", t:"Safe & Secure",  d:"All bookings protected and verified"           },
  { icon:"🤝", t:"24/7 Support",    d:"Expert team ready to help anytime"            },
  { icon:"✅", t:"Verified Tours",  d:"All operators vetted for quality"             },
  { icon:"🌍", t:"200+ Destinations",d:"Worldwide network of premium partners"       },
  { icon:"📱", t:"Easy Booking",    d:"Book in minutes from any device"              },
];

export default function Home() {
  const { dark } = useTheme();
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [booked, setBooked] = useState<number[]>([]);
  const [modal, setModal] = useState<null | typeof packages[0]>(null);
  const [bForm, setBForm] = useState({ name:"", email:"", date:"", travelers:1 });

  const filtered = packages.filter(p =>
    (cat === "All" || p.cat === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const bg   = dark ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";

  const submitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Booking confirmed for ${modal?.name}!\nName: ${bForm.name}\nDate: ${bForm.date}`);
    setBooked(b => [...b, modal!.id]);
    setModal(null);
    setBForm({ name:"", email:"", date:"", travelers:1 });
  };

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />

      {/* Hero */}
      <section className={`relative overflow-hidden ${dark ? "bg-gradient-to-br from-sky-950 via-slate-950 to-blue-950" : "bg-gradient-to-br from-sky-50 via-white to-blue-50"}`}>
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 text-sm font-semibold rounded-full w-fit">
              🔥 Limited time deals available
            </div>
            <h1 className={`text-5xl lg:text-7xl font-black leading-tight ${dark ? "text-white" : "text-slate-900"}`}>
              Explore the<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">World With Us</span>
            </h1>
            <p className={`text-lg max-w-lg ${dark ? "text-slate-400" : "text-slate-600"}`}>
              Discover breathtaking destinations, book curated tours, and create memories that last a lifetime with TravelHub.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-2xl no-underline transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/25 hover:-translate-y-0.5">
                Explore Packages →
              </Link>
              <Link to="/about" className={`px-8 py-4 font-black rounded-2xl no-underline transition-all duration-300 border-2 ${dark ? "border-slate-700 text-slate-300 hover:border-sky-500" : "border-slate-300 text-slate-700 hover:border-sky-500"}`}>
                Learn More
              </Link>
            </div>
            <div className="flex flex-wrap gap-6">
              {["Free Cancellation","Best Price Guarantee","Instant Confirmation"].map((t, i) => (
                <span key={i} className="flex items-center gap-1.5 text-sm">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className={dark ? "text-slate-400" : "text-slate-600"}>{t}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Hero Cards Grid */}
          <div className="flex-1 grid grid-cols-2 gap-4 max-w-md w-full">
            {packages.slice(0,4).map((p, i) => (
              <div key={i} className={`rounded-2xl p-5 border text-center hover:-translate-y-1 transition-all duration-300 cursor-pointer hover:shadow-lg ${card}`}
                onClick={() => setModal(p)}>
                <div className="text-4xl mb-2">{p.img}</div>
                <p className={`text-xs font-bold truncate ${dark ? "text-slate-300" : "text-slate-700"}`}>{p.name}</p>
                <p className="text-sky-500 font-black text-sm mt-1">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className={`py-10 border-y ${dark ? "border-slate-800 bg-slate-900" : "border-slate-100 bg-white"}`}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[{v:"50K+",l:"Happy Travelers"},{v:"200+",l:"Destinations"},{v:"500+",l:"Tour Packages"},{v:"4.9★",l:"Average Rating"}].map((s,i) => (
            <div key={i}>
              <div className="text-3xl font-black text-sky-500 mb-1">{s.v}</div>
              <div className={`text-sm ${dark ? "text-slate-500" : "text-slate-500"}`}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className={`text-3xl font-black ${dark ? "text-white" : "text-slate-900"}`}>Featured Packages</h2>
            <p className={`text-sm mt-1 ${dark ? "text-slate-500" : "text-slate-500"}`}>Handpicked travel experiences</p>
          </div>
          <input type="text" placeholder="Search destinations..." value={search} onChange={e => setSearch(e.target.value)}
            className={`px-4 py-2.5 rounded-xl border text-sm w-60 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all duration-200 ${inp}`} />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm font-bold border-0 cursor-pointer transition-all duration-200 ${cat === c ? "bg-sky-600 text-white shadow-lg shadow-sky-500/25" : dark ? "bg-slate-800 text-slate-400 hover:bg-slate-700" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {c}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map(pkg => (
            <div key={pkg.id} className={`rounded-2xl border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${card}`}>
              <div className={`relative h-44 flex items-center justify-center text-7xl ${dark ? "bg-slate-800" : "bg-slate-50"} group-hover:scale-105 transition-transform duration-500 overflow-hidden`}>
                {pkg.img}
                {pkg.badge && (
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-black text-white ${pkg.badge==="Best Seller"?"bg-sky-500":pkg.badge==="Hot"?"bg-orange-500":pkg.badge==="New"?"bg-green-500":"bg-purple-500"}`}>
                    {pkg.badge}
                  </span>
                )}
              </div>
              <div className="p-4">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${dark ? "bg-slate-800 text-sky-400" : "bg-sky-50 text-sky-600"}`}>{pkg.cat}</span>
                <h3 className={`text-sm font-black mt-2 mb-1 leading-snug ${dark ? "text-white" : "text-slate-900"}`}>{pkg.name}</h3>
                <div className="flex items-center gap-1 mb-3">
                  <span className="text-yellow-400 text-xs">⭐</span>
                  <span className={`text-xs font-semibold ${dark ? "text-slate-300" : "text-slate-700"}`}>{pkg.rating}</span>
                  <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>({pkg.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-black ${dark ? "text-white" : "text-slate-900"}`}>{pkg.price}</span>
                  <button onClick={() => setModal(pkg)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border-0 cursor-pointer transition-all duration-200 ${booked.includes(pkg.id) ? "bg-green-500 text-white" : "bg-sky-600 hover:bg-sky-700 text-white"}`}>
                    {booked.includes(pkg.id) ? "✓ Booked" : "Book Now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className={`inline-block px-8 py-4 border-2 border-sky-500 text-sky-500 font-black rounded-2xl no-underline hover:bg-sky-600 hover:text-white transition-all duration-300`}>
            View All Packages →
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={`py-16 ${dark ? "bg-slate-900" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Why Choose TravelHub?</h2>
            <p className={`${dark ? "text-slate-500" : "text-slate-500"}`}>Everything you need for the perfect trip</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className={`rounded-2xl border p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${dark ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-100"}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 ${dark ? "bg-slate-900" : "bg-white"} shadow-sm`}>{f.icon}</div>
                <h3 className={`text-base font-black mb-1 ${dark ? "text-white" : "text-slate-900"}`}>{f.t}</h3>
                <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-sky-600 to-blue-700 p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_50%,white_1px,transparent_1px)] bg-[size:24px_24px]" />
          <h2 className="text-3xl font-black mb-3 relative">Ready for Your Next Adventure?</h2>
          <p className="text-sky-100 mb-8 relative">Join 50,000+ travelers who trust TravelHub for unforgettable journeys</p>
          <div className="flex flex-wrap gap-4 justify-center relative">
            <Link to="/register" className="px-8 py-4 bg-white text-sky-600 font-black rounded-2xl no-underline hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">Get Started Free →</Link>
            <Link to="/contact"  className="px-8 py-4 border-2 border-white/50 text-white font-black rounded-2xl no-underline hover:border-white hover:bg-white/10 transition-all duration-300">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={e => { if(e.target===e.currentTarget) setModal(null); }}>
          <div className={`rounded-3xl p-8 w-full max-w-md shadow-2xl ${dark ? "bg-slate-900" : "bg-white"}`}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className={`text-xl font-black ${dark ? "text-white" : "text-slate-900"}`}>Book: {modal.name}</h2>
                <p className="text-sky-500 font-bold">{modal.price} per person</p>
              </div>
              <button onClick={() => setModal(null)} className="w-9 h-9 flex items-center justify-center rounded-xl bg-transparent border-0 cursor-pointer text-xl text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={submitBooking} className="flex flex-col gap-4">
              {[{label:"Full Name *", type:"text", key:"name", ph:"John Doe"},
                {label:"Email *",    type:"email",key:"email",ph:"you@example.com"},
                {label:"Travel Date *",type:"date",key:"date",ph:""}].map(f => (
                <div key={f.key} className="flex flex-col gap-1.5">
                  <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>{f.label}</label>
                  <input type={f.type} required placeholder={f.ph}
                    value={(bForm as any)[f.key]}
                    onChange={e => setBForm(b => ({ ...b, [f.key]: e.target.value }))}
                    className={`px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 ${inp}`} />
                </div>
              ))}
              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Travelers</label>
                <input type="number" min={1} value={bForm.travelers} onChange={e => setBForm(b => ({ ...b, travelers: Number(e.target.value) }))}
                  className={`px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 ${inp}`} />
              </div>
              <button type="submit" className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl border-0 cursor-pointer transition-colors duration-200 mt-2">Confirm Booking ✈</button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
