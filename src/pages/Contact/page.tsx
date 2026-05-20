import { useState } from "react";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const faq = [
  { q:"How do I book a package?",         a:"Click Book Now on any package, fill your details and confirm. You'll get a confirmation email instantly." },
  { q:"Can I modify my booking?",          a:"Yes! Modify dates and traveler count up to 7 days before departure via your Dashboard." },
  { q:"What's your cancellation policy?",  a:"Full refund 30+ days before travel. 50% refund 15–29 days prior. No refund within 14 days." },
  { q:"Do you offer travel insurance?",    a:"Yes — comprehensive coverage for emergencies, cancellations, lost luggage included in Premium packages." },
  { q:"How do loyalty points work?",       a:"Earn 1 point per $1 spent. 1,000 points = $50 credit on your next booking." },
  { q:"Is my payment secure?",            a:"Absolutely. We use 256-bit SSL encryption and are PCI-DSS compliant. Your data is always safe." },
];

const departments = [
  { dept:"Bookings",         email:"bookings@travelhub.com",  phone:"+1 (555) 111-2222", spec:"Tour & flight bookings"   },
  { dept:"Customer Support", email:"support@travelhub.com",   phone:"+1 (555) 333-4444", spec:"General help & support"   },
  { dept:"Payments",         email:"billing@travelhub.com",   phone:"+1 (555) 555-6666", spec:"Payment & billing issues" },
  { dept:"Partnerships",     email:"partners@travelhub.com",  phone:"+1 (555) 777-8888", spec:"Business partnerships"    },
];

export default function Contact() {
  const { dark } = useTheme();
  const [form, setForm] = useState({ name:"", email:"", phone:"", subject:"", message:"", newsletter:false });
  const [sent, setSent] = useState(false);
  const set = (f: string, v: string | boolean) => setForm(p => ({ ...p, [f]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) { alert("Please fill all required fields!"); return; }
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name:"", email:"", phone:"", subject:"", message:"", newsletter:false });
  };

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";
  const lbl  = dark ? "text-slate-400" : "text-slate-600";
  const iCls = `px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 w-full ${inp}`;
  const thC  = `px-4 py-3 text-left text-xs font-black uppercase tracking-wide text-white bg-sky-600`;
  const tdC  = `px-4 py-3 text-sm border-b ${dark ? "border-slate-800 text-slate-300" : "border-slate-100 text-slate-600"}`;

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-5">

        {/* Hero */}
        <section className={`relative overflow-hidden rounded-3xl mb-12 px-8 py-20 text-center ${dark ? "bg-gradient-to-br from-sky-950 via-slate-950 to-blue-950" : "bg-gradient-to-br from-sky-50 via-white to-blue-50"}`}>
          <h1 className={`text-4xl lg:text-5xl font-black mb-3 ${dark ? "text-white" : "text-slate-900"}`}>Get in Touch ✉️</h1>
          <p className={`text-lg max-w-xl mx-auto ${dark ? "text-slate-400" : "text-slate-600"}`}>
            Have a question about your trip? We're here to help 24/7.
          </p>
        </section>

        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {[
            { icon:"📍", t:"Office",       lines:["123 Travel Street","New York, NY 10001","United States"]        },
            { icon:"📞", t:"Phone",        lines:["+1 (555) 123-4567","Toll Free: 1-800-TRAVEL","Mon–Fri 9–6 PM"]  },
            { icon:"✉️", t:"Email",        lines:["support@travelhub.com","bookings@travelhub.com","info@travelhub.com"] },
            { icon:"🕐", t:"Hours",        lines:["Mon–Fri: 9AM – 6PM","Saturday: 10AM – 4PM","Sunday: Closed"]    },
          ].map((c, i) => (
            <div key={i} className={`rounded-2xl border p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${card}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 ${dark ? "bg-slate-800" : "bg-sky-50"}`}>{c.icon}</div>
              <h3 className={`text-sm font-black mb-3 ${dark ? "text-white" : "text-slate-900"}`}>{c.t}</h3>
              {c.lines.map((line, j) => (
                <p key={j} className={`text-xs leading-7 ${dark ? "text-slate-400" : "text-slate-500"}`}>{line}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-8 mb-12">

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <h2 className={`text-2xl font-black mb-6 ${dark ? "text-white" : "text-slate-900"}`}>Send Us a Message</h2>
            <div className={`rounded-2xl border p-8 ${card}`}>
              {sent ? (
                <div className="text-center py-10">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className={`text-xl font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Message Sent!</h3>
                  <p className={`text-sm ${dark ? "text-slate-500" : "text-slate-500"}`}>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-xs font-bold ${lbl}`}>Full Name *</label>
                      <input type="text" required placeholder="John Doe" value={form.name} onChange={e => set("name",e.target.value)} className={iCls} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-xs font-bold ${lbl}`}>Email Address *</label>
                      <input type="email" required placeholder="you@example.com" value={form.email} onChange={e => set("email",e.target.value)} className={iCls} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={`text-xs font-bold ${lbl}`}>Phone Number</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => set("phone",e.target.value)} className={iCls} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={`text-xs font-bold ${lbl}`}>Subject *</label>
                    <select required value={form.subject} onChange={e => set("subject",e.target.value)} className={`${iCls} cursor-pointer`}>
                      <option value="">Select a subject</option>
                      <option>Booking Inquiry</option>
                      <option>Customer Support</option>
                      <option>Feedback</option>
                      <option>Partnership</option>
                      <option>Complaint</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={`text-xs font-bold ${lbl}`}>Message *</label>
                    <textarea required rows={5} placeholder="Tell us how we can help..." value={form.message} onChange={e => set("message",e.target.value)}
                      className={`${iCls} resize-y`} />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.newsletter} onChange={e => set("newsletter",e.target.checked)} className="w-4 h-4 accent-sky-600" />
                    <span className={`text-sm ${dark ? "text-slate-400" : "text-slate-600"}`}>Subscribe to travel deals newsletter</span>
                  </label>
                  <button type="submit" className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 mt-2">
                    Send Message ✉️
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* FAQ */}
          <div className="lg:col-span-2">
            <h2 className={`text-2xl font-black mb-6 ${dark ? "text-white" : "text-slate-900"}`}>FAQs</h2>
            <div className="flex flex-col gap-3">
              {faq.map((f, i) => (
                <div key={i} className={`rounded-2xl border p-5 hover:shadow-md transition-all duration-200 ${card}`}>
                  <h3 className={`text-sm font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>❓ {f.q}</h3>
                  <p className={`text-xs leading-relaxed ${dark ? "text-slate-400" : "text-slate-500"}`}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Table */}
        <h2 className={`text-2xl font-black mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Department Directory</h2>
        <div className="w-full overflow-x-auto rounded-2xl shadow-md mb-12">
          <table className="w-full border-collapse">
            <thead>
              <tr>{["Department","Email","Phone","Specialty"].map(h => <th key={h} className={thC}>{h}</th>)}</tr>
            </thead>
            <tbody className={dark ? "bg-slate-900" : "bg-white"}>
              {departments.map((d, i) => (
                <tr key={i} className={`last:border-0 hover:${dark?"bg-slate-800":"bg-slate-50"} transition-colors duration-150 ${i%2===1 ? dark?"bg-slate-800/50":"bg-slate-50" : ""}`}>
                  <td className={`${tdC} font-black text-sky-500`}>{d.dept}</td>
                  <td className={tdC}>{d.email}</td>
                  <td className={tdC}>{d.phone}</td>
                  <td className={tdC}>{d.spec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  );
}
