import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

const team = [
  { name:"Alexandra Reed",  role:"CEO & Co-Founder",      avatar:"👩‍💼", bio:"15+ years in travel industry. Former VP at Expedia. Passionate about making travel accessible to everyone.",          social:"🐦 LinkedIn" },
  { name:"Marcus Chen",     role:"CTO & Co-Founder",      avatar:"👨‍💻", bio:"Built booking systems for 10M+ users. Full-stack expert who believes technology should disappear into the experience.", social:"🐦 LinkedIn" },
  { name:"Priya Sharma",    role:"Head of Design",        avatar:"👩‍🎨", bio:"Award-winning UX designer. Previously at Airbnb. Creates interfaces that feel like a warm welcome.",                  social:"🐦 LinkedIn" },
  { name:"James O'Brien",   role:"Head of Destinations",  avatar:"👨‍🌍", bio:"Visited 80+ countries. Former National Geographic travel writer. Curates every package with a traveler's eye.",       social:"🐦 LinkedIn" },
  { name:"Sofia Martinez",  role:"Customer Experience",   avatar:"👩‍🤝", bio:"Obsessed with customer happiness. 98% satisfaction rate under her leadership. Speaks 5 languages.",                  social:"🐦 LinkedIn" },
  { name:"Devon Park",      role:"Lead Engineer",         avatar:"🧑‍💻", bio:"Open-source contributor. Built our real-time booking engine. Runs marathons when not shipping code.",                 social:"🐦 LinkedIn" },
  { name:"Rachel Kim",      role:"Product Manager",       avatar:"👩‍📋", bio:"Ships features users love. Data-driven but human-centered. Former Google PM with a passion for travel tech.",         social:"🐦 LinkedIn" },
  { name:"Tobias Müller",   role:"Finance Director",      avatar:"👨‍💼", bio:"Former Goldman Sachs. Keeps us financially healthy so we can focus on building the best travel platform.",           social:"🐦 LinkedIn" },
];

const values = [
  { icon:"🤝", t:"Traveler First",     d:"Every decision starts with one question: does this make travel better for our customers?"         },
  { icon:"🔬", t:"Quality Obsessed",   d:"We personally vet every destination, hotel, and guide before it appears on our platform."         },
  { icon:"🌿", t:"Sustainable Travel", d:"Committed to eco-friendly tourism and carbon-neutral operations by 2026."                         },
  { icon:"🔒", t:"Privacy & Trust",    d:"Your data is sacred. We never sell personal information to third parties. Ever."                  },
  { icon:"💡", t:"Always Improving",   d:"We ship updates every week based on traveler feedback. Your voice shapes our platform."           },
  { icon:"❤️", t:"Community",         d:"1% of every booking goes to local community projects in the destinations we operate."             },
];

const milestones = [
  { year:"2019", evt:"TravelHub founded in New York City with a team of 5" },
  { year:"2020", evt:"Survived the pandemic by pivoting to virtual travel experiences" },
  { year:"2021", evt:"Series A — $20M raised. Expanded to 50+ destinations" },
  { year:"2022", evt:"Launched mobile app — 1M downloads in first 3 months" },
  { year:"2023", evt:"Reached 50,000 customers across 30 countries" },
  { year:"2024", evt:"TravelHub 3.0 launched with AI-powered trip planning" },
];

export default function About() {
  const { dark } = useTheme();
  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />

      {/* Hero */}
      <section className={`relative overflow-hidden py-28 px-6 ${dark ? "bg-gradient-to-br from-sky-950 via-slate-950 to-blue-950" : "bg-gradient-to-br from-sky-50 via-white to-blue-50"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6 ${dark ? "bg-sky-950 text-sky-400" : "bg-sky-100 text-sky-600"}`}>
            🏢 Our Story
          </div>
          <h1 className={`text-5xl lg:text-6xl font-black mb-6 leading-tight ${dark ? "text-white" : "text-slate-900"}`}>
            We Believe Everyone<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">Deserves to Explore</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>
            TravelHub was born from a simple frustration — booking travel was complicated, expensive, and stressful. We set out to change that in 2019 and haven't stopped since.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className={`py-14 border-y ${dark ? "border-slate-800 bg-slate-900" : "border-slate-100 bg-white"}`}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[{v:"50K+",l:"Happy Travelers"},{v:"200+",l:"Destinations"},{v:"500+",l:"Tour Packages"},{v:"4.9★",l:"Average Rating"}].map((s,i) => (
            <div key={i}>
              <div className="text-4xl font-black text-sky-500 mb-1">{s.v}</div>
              <div className={`text-sm font-medium ${dark ? "text-slate-500" : "text-slate-500"}`}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className={`text-3xl font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Our Core Values</h2>
          <p className={`${dark ? "text-slate-500" : "text-slate-500"}`}>The principles guiding every decision we make</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v, i) => (
            <div key={i} className={`rounded-2xl border p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${card}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 ${dark ? "bg-slate-800" : "bg-sky-50"}`}>{v.icon}</div>
              <h3 className={`text-base font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>{v.t}</h3>
              <p className={`text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className={`py-16 ${dark ? "bg-slate-900" : "bg-white"}`}>
        <div className="max-w-3xl mx-auto px-6">
          <h2 className={`text-3xl font-black text-center mb-12 ${dark ? "text-white" : "text-slate-900"}`}>Our Journey 🗺️</h2>
          <div className="relative">
            <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${dark ? "bg-slate-700" : "bg-slate-200"}`} />
            <div className="flex flex-col gap-8 pl-16">
              {milestones.map((m, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-10 w-5 h-5 rounded-full bg-sky-500 border-4 border-sky-200 top-0.5 shadow-md shadow-sky-500/30" />
                  <span className="text-sky-500 text-xs font-black uppercase tracking-widest">{m.year}</span>
                  <p className={`text-sm font-semibold mt-1 ${dark ? "text-slate-300" : "text-slate-700"}`}>{m.evt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM SECTION ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4 ${dark ? "bg-sky-950 text-sky-400" : "bg-sky-100 text-sky-600"}`}>
            👥 The People Behind TravelHub
          </div>
          <h2 className={`text-3xl font-black mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Meet Our Team</h2>
          <p className={`max-w-xl mx-auto ${dark ? "text-slate-500" : "text-slate-500"}`}>
            A passionate group of travelers, engineers, and dreamers united by one mission — making travel unforgettable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <div key={i} className={`rounded-2xl border p-6 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group ${card}`}>
              <div className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 ${dark ? "bg-slate-800" : "bg-sky-50"}`}>
                {member.avatar}
              </div>
              <h3 className={`text-sm font-black mb-0.5 ${dark ? "text-white" : "text-slate-900"}`}>{member.name}</h3>
              <p className="text-xs text-sky-500 font-bold mb-3">{member.role}</p>
              <p className={`text-xs leading-relaxed mb-4 ${dark ? "text-slate-400" : "text-slate-500"}`}>{member.bio}</p>
              <div className="flex justify-center gap-2">
                {["🐦","💼"].map((icon, j) => (
                  <a key={j} href="#" className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm no-underline transition-colors duration-200 ${dark ? "bg-slate-800 hover:bg-slate-700" : "bg-slate-100 hover:bg-slate-200"}`}>{icon}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="rounded-3xl bg-gradient-to-r from-sky-600 to-blue-700 p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_50%,white_1px,transparent_1px)] bg-[size:24px_24px]" />
          <h2 className="text-3xl font-black mb-3 relative">Ready to Start Your Adventure?</h2>
          <p className="text-sky-100 mb-8 relative">Join 50,000+ travelers who trust TravelHub</p>
          <div className="flex flex-wrap gap-4 justify-center relative">
            <a href="/register" className="px-8 py-4 bg-white text-sky-600 font-black rounded-2xl no-underline hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">Get Started Free →</a>
            <a href="/contact"  className="px-8 py-4 border-2 border-white/50 text-white font-black rounded-2xl no-underline hover:border-white hover:bg-white/10 transition-all duration-300">Contact Us</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
