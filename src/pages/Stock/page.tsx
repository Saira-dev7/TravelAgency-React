import { useState } from "react";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { useTheme } from "../../App";

interface Item { id:string; name:string; category:string; quantity:number; price:number; description:string; reorder:number; }

const initStock: Item[] = [
  { id:"STK001", name:"Maldives Paradise",             category:"Package",   quantity:25,  price:2500, description:"7-day luxury vacation",          reorder:10 },
  { id:"STK002", name:"Swiss Alps Adventure",          category:"Package",   quantity:18,  price:3200, description:"10-day mountain tour",            reorder:8  },
  { id:"STK003", name:"Tokyo City Explorer",           category:"Package",   quantity:12,  price:1800, description:"5-day city exploration",          reorder:5  },
  { id:"STK004", name:"Bali Resort Suite",             category:"Hotel",     quantity:35,  price:850,  description:"Luxury beach resort",             reorder:15 },
  { id:"STK005", name:"Paris Hotel Premium",           category:"Hotel",     quantity:8,   price:950,  description:"Central Paris location",          reorder:5  },
  { id:"STK006", name:"International Flight Pack",     category:"Flight",    quantity:50,  price:600,  description:"Round-trip flights",              reorder:20 },
  { id:"STK007", name:"Skydiving Experience",          category:"Activity",  quantity:15,  price:500,  description:"Tandem skydiving adventure",       reorder:5  },
  { id:"STK008", name:"Mountain Climbing Guide",       category:"Activity",  quantity:10,  price:400,  description:"Guided mountain climb",            reorder:3  },
  { id:"STK009", name:"Comprehensive Travel Insurance",category:"Insurance", quantity:100, price:250,  description:"30-day full coverage",            reorder:50 },
  { id:"STK010", name:"Patagonia Expedition",          category:"Package",   quantity:6,   price:4100, description:"12-day wilderness trek",           reorder:3  },
  { id:"STK011", name:"African Safari Tour",           category:"Package",   quantity:9,   price:3500, description:"8-day wildlife safari",            reorder:4  },
  { id:"STK012", name:"Greek Island Hopping",          category:"Package",   quantity:14,  price:2600, description:"9-day island tour",               reorder:6  },
];

type Modal = "view"|"insert"|"delete"|"chart"|null;

const level = (item: Item) => item.quantity > item.reorder * 2 ? "high" : item.quantity > item.reorder ? "medium" : "low";
const badge = (l: string) => l==="high" ? "bg-green-100 text-green-700" : l==="medium" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700";
const levelTxt = (l: string) => l==="high" ? "✓ In Stock" : l==="medium" ? "⚠ Medium" : "🔴 Low";

export default function Stock() {
  const { dark } = useTheme();
  const [stock,      setStock]      = useState<Item[]>(initStock);
  const [modal,      setModal]      = useState<Modal>(null);
  const [search,     setSearch]     = useState("");
  const [catFilter,  setCatFilter]  = useState("");
  const [ins,        setIns]        = useState({ name:"", category:"", quantity:"", price:"", description:"", reorder:"" });
  const [delId,      setDelId]      = useState("");
  const [delConfirm, setDelConfirm] = useState("");

  const filtered = stock.filter(i =>
    (i.name.toLowerCase().includes(search.toLowerCase()) || i.id.toLowerCase().includes(search.toLowerCase())) &&
    (!catFilter || i.category === catFilter)
  );

  const handleInsert = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = "STK" + String(stock.length + 1).padStart(3,"0");
    setStock([...stock, { id:newId, name:ins.name, category:ins.category, quantity:parseInt(ins.quantity), price:parseFloat(ins.price), description:ins.description, reorder:parseInt(ins.reorder)||5 }]);
    alert("✅ Added! ID: " + newId);
    setIns({ name:"", category:"", quantity:"", price:"", description:"", reorder:"" });
    setModal(null);
  };

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    const item = stock.find(s => s.id === delId);
    if (!item) { alert("Please select an item"); return; }
    if (delConfirm !== item.name) { alert("Name does not match!"); return; }
    setStock(stock.filter(s => s.id !== delId));
    alert("✅ Deleted!");
    setDelId(""); setDelConfirm(""); setModal(null);
  };

  const deleteRow = (id: string) => {
    if (confirm("Delete this item?")) setStock(stock.filter(s => s.id !== id));
  };

  const catData: Record<string, { qty:number; val:number }> = {};
  stock.forEach(item => {
    if (!catData[item.category]) catData[item.category] = { qty:0, val:0 };
    catData[item.category].qty += item.quantity;
    catData[item.category].val += item.quantity * item.price;
  });
  const maxQty = Math.max(...Object.values(catData).map(c => c.qty));
  const maxVal = Math.max(...Object.values(catData).map(c => c.val));
  const lowCount = stock.filter(i => i.quantity <= i.reorder).length;

  const bg   = dark ? "bg-slate-950" : "bg-slate-50";
  const card = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const inp  = dark ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400";
  const iCls = `px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200 w-full ${inp}`;
  const thC  = `px-4 py-3 text-left text-xs font-black uppercase tracking-wide text-white bg-sky-600`;
  const tdC  = dark ? "px-4 py-3 text-sm border-b border-slate-800 text-slate-300" : "px-4 py-3 text-sm border-b border-slate-100 text-slate-600";

  const Overlay = ({ children }: { children: React.ReactNode }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={e => { if(e.target===e.currentTarget) setModal(null); }}>
      <div className={`rounded-3xl p-8 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto ${dark ? "bg-slate-900" : "bg-white"}`}>{children}</div>
    </div>
  );

  const ModalHeader = ({ title }: { title: string }) => (
    <div className="flex justify-between items-center mb-6 pb-4" style={{ borderBottom: dark ? "2px solid #1e293b" : "2px solid #f1f5f9" }}>
      <h2 className={`text-xl font-black ${dark ? "text-white" : "text-slate-900"}`}>{title}</h2>
      <button onClick={() => setModal(null)} className={`w-9 h-9 flex items-center justify-center rounded-xl border-0 cursor-pointer text-xl ${dark ? "bg-slate-800 text-slate-400 hover:text-white" : "bg-slate-100 text-slate-400 hover:text-slate-700"}`}>✕</button>
    </div>
  );

  return (
    <div className={`min-h-screen ${bg}`}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Hero */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-600 to-blue-800 p-10 mb-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,white_1px,transparent_1px)] bg-[size:20px_20px]" />
          <h1 className="text-4xl font-black text-white m-0 relative">📦 Stock Management</h1>
          <p className="text-sky-100 mt-3 relative">Manage your travel packages inventory</p>
        </div>

        {/* Info */}
        <div className={`rounded-2xl border-l-4 border-sky-500 px-5 py-4 mb-8 text-sm ${dark ? "bg-slate-800 text-slate-300" : "bg-sky-50 text-slate-700"}`}>
          <strong className="text-sky-500">💡 Tip:</strong> Use the action buttons to view, add, delete, and visualize your inventory.
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { l:"Total Items", v:stock.length, c:"from-sky-500 to-blue-600"     },
            { l:"Total Value",  v:"$" + (stock.reduce((s,i)=>s+i.quantity*i.price,0)/1000).toFixed(1)+"K", c:"from-green-500 to-emerald-600" },
            { l:"Low Stock",    v:lowCount,     c:"from-red-500 to-orange-600"   },
            { l:"Categories",   v:Object.keys(catData).length, c:"from-purple-500 to-indigo-600" },
          ].map((s, i) => (
            <div key={i} className={`rounded-2xl border p-6 ${card}`}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.c} flex items-center justify-center text-white font-black text-sm mb-3`}>
                {typeof s.v === "number" ? s.v : ""}
              </div>
              <p className={`text-2xl font-black mb-1 ${dark ? "text-white" : "text-slate-900"}`}>{s.v}</p>
              <p className={`text-xs font-medium ${dark ? "text-slate-500" : "text-slate-500"}`}>{s.l}</p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-10">
          <button onClick={() => setModal("view")}   className="flex items-center gap-2 px-6 py-4 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-2xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">👁️ View All</button>
          <button onClick={() => setModal("insert")} className="flex items-center gap-2 px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">➕ Add Stock</button>
          <button onClick={() => setModal("delete")} className="flex items-center gap-2 px-6 py-4 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">🗑️ Delete Stock</button>
          <button onClick={() => setModal("chart")}  className="flex items-center gap-2 px-6 py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black rounded-2xl border-0 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">📊 View Charts</button>
        </div>

        {/* Feature Cards */}
        <h2 className={`text-2xl font-black mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon:"📊", t:"Real-time Tracking",  d:"Monitor inventory levels instantly with live updates." },
            { icon:"📈", t:"Visual Analytics",    d:"Bar charts for quantity and value by category."        },
            { icon:"🔔", t:"Low Stock Alerts",    d:"Get warnings when items fall below reorder point."     },
            { icon:"🔍", t:"Search & Filter",     d:"Find items quickly by name, ID or category."           },
            { icon:"📝", t:"Full CRUD",           d:"Create, read, update and delete stock items."          },
            { icon:"⚡", t:"Instant Updates",     d:"Changes reflect immediately across all views."         },
          ].map((c, i) => (
            <div key={i} className={`rounded-2xl border p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${card}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 ${dark ? "bg-slate-800" : "bg-sky-50"}`}>{c.icon}</div>
              <h3 className={`text-base font-black mb-1 ${dark ? "text-white" : "text-slate-900"}`}>{c.t}</h3>
              <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{c.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── VIEW MODAL ── */}
      {modal === "view" && (
        <Overlay>
          <ModalHeader title="📋 All Stock Items" />
          <div className="flex flex-wrap gap-3 mb-4">
            <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
              className={`flex-1 min-w-40 px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-sky-500 transition-all duration-200 ${inp}`} />
            <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
              className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-sky-500 cursor-pointer transition-all duration-200 ${inp}`}>
              <option value="">All Categories</option>
              {["Package","Hotel","Flight","Activity","Insurance"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead><tr>{["ID","Name","Category","Qty","Price","Status","Actions"].map(h => <th key={h} className={thC}>{h}</th>)}</tr></thead>
              <tbody className={dark ? "bg-slate-900" : "bg-white"}>
                {filtered.map(item => {
                  const lvl = level(item);
                  return (
                    <tr key={item.id} className={`hover:${dark?"bg-slate-800":"bg-slate-50"} transition-colors duration-150`}>
                      <td className={`${tdC} font-mono font-black text-sky-500`}>{item.id}</td>
                      <td className={`${tdC} font-semibold`}>{item.name}</td>
                      <td className={tdC}>{item.category}</td>
                      <td className={`${tdC} font-bold`}>{item.quantity}</td>
                      <td className={`${tdC} font-bold`}>${item.price.toLocaleString()}</td>
                      <td className={tdC}><span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${badge(lvl)}`}>{levelTxt(lvl)}</span></td>
                      <td className={tdC}>
                        <div className="flex gap-1.5">
                          <button onClick={() => alert("Edit: " + item.name)} className="px-2.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-lg border-0 cursor-pointer transition-colors duration-200">Edit</button>
                          <button onClick={() => deleteRow(item.id)} className="px-2.5 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg border-0 cursor-pointer transition-colors duration-200">Del</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <button onClick={() => setModal(null)} className="w-full mt-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl border-0 cursor-pointer transition-colors duration-200">Close</button>
        </Overlay>
      )}

      {/* ── INSERT MODAL ── */}
      {modal === "insert" && (
        <Overlay>
          <ModalHeader title="➕ Add New Stock Item" />
          <form onSubmit={handleInsert} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5"><label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Item Name *</label><input type="text" required placeholder="e.g., Maldives Paradise" value={ins.name} onChange={e => setIns({...ins,name:e.target.value})} className={iCls} /></div>
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Category *</label>
              <select required value={ins.category} onChange={e => setIns({...ins,category:e.target.value})} className={`${iCls} cursor-pointer`}>
                <option value="">Select Category</option>
                {["Package","Hotel","Flight","Activity","Insurance"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5"><label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Quantity *</label><input type="number" required min={1} placeholder="50" value={ins.quantity} onChange={e => setIns({...ins,quantity:e.target.value})} className={iCls} /></div>
              <div className="flex flex-col gap-1.5"><label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Unit Price *</label><input type="number" required min={0} step={0.01} placeholder="2500.00" value={ins.price} onChange={e => setIns({...ins,price:e.target.value})} className={iCls} /></div>
            </div>
            <div className="flex flex-col gap-1.5"><label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Description</label><textarea rows={3} placeholder="Description..." value={ins.description} onChange={e => setIns({...ins,description:e.target.value})} className={`${iCls} resize-none`} /></div>
            <div className="flex flex-col gap-1.5"><label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Reorder Level</label><input type="number" min={1} placeholder="10" value={ins.reorder} onChange={e => setIns({...ins,reorder:e.target.value})} className={iCls} /></div>
            <div className="flex gap-3 mt-2">
              <button type="submit" className="flex-1 py-3.5 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl border-0 cursor-pointer transition-colors duration-200">Add to Inventory</button>
              <button type="button" onClick={() => setModal(null)} className={`flex-1 py-3.5 font-black rounded-xl border-0 cursor-pointer transition-colors duration-200 ${dark ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>Cancel</button>
            </div>
          </form>
        </Overlay>
      )}

      {/* ── DELETE MODAL ── */}
      {modal === "delete" && (
        <Overlay>
          <ModalHeader title="🗑️ Delete Stock Item" />
          <form onSubmit={handleDelete} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Select Item *</label>
              <select required value={delId} onChange={e => setDelId(e.target.value)} className={`${iCls} cursor-pointer`}>
                <option value="">Choose item to delete...</option>
                {stock.map(i => <option key={i.id} value={i.id}>{i.name} ({i.id})</option>)}
              </select>
            </div>
            <div className={`rounded-xl border-l-4 border-orange-500 px-4 py-3 text-sm ${dark ? "bg-slate-800 text-slate-300" : "bg-orange-50 text-slate-700"}`}>
              <strong className="text-orange-500">⚠️ Warning:</strong> This action is permanent and cannot be undone.
            </div>
            <div className="flex flex-col gap-1.5">
              <label className={`text-xs font-bold ${dark ? "text-slate-400" : "text-slate-600"}`}>Type exact item name to confirm</label>
              <input type="text" placeholder="Type item name..." value={delConfirm} onChange={e => setDelConfirm(e.target.value)} className={iCls} />
            </div>
            <div className="flex gap-3 mt-2">
              <button type="submit" className="flex-1 py-3.5 bg-red-500 hover:bg-red-600 text-white font-black rounded-xl border-0 cursor-pointer transition-colors duration-200">Delete Permanently</button>
              <button type="button" onClick={() => setModal(null)} className={`flex-1 py-3.5 font-black rounded-xl border-0 cursor-pointer transition-colors duration-200 ${dark ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>Cancel</button>
            </div>
          </form>
        </Overlay>
      )}

      {/* ── CHART MODAL ── */}
      {modal === "chart" && (
        <Overlay>
          <ModalHeader title="📊 Inventory Charts" />

          {/* Quantity Chart */}
          <div className={`rounded-2xl p-6 mb-5 border ${dark ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-100"}`}>
            <p className={`text-center text-sm font-black mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Quantity by Category</p>
            <div className="flex items-end justify-around gap-3 h-48">
              {Object.entries(catData).map(([cat, data]) => (
                <div key={cat} className="flex flex-col items-center gap-2 flex-1">
                  <span className={`text-xs font-black ${dark ? "text-white" : "text-slate-900"}`}>{data.qty}</span>
                  <div className="w-full rounded-t-xl bg-gradient-to-t from-sky-600 to-cyan-400 transition-all duration-700 min-h-2" style={{ height:`${(data.qty/maxQty)*160}px` }} />
                  <span className={`text-xs font-semibold text-center ${dark ? "text-slate-400" : "text-slate-500"}`}>{cat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Value Chart */}
          <div className={`rounded-2xl p-6 mb-5 border ${dark ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-100"}`}>
            <p className={`text-center text-sm font-black mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Inventory Value by Category</p>
            <div className="flex items-end justify-around gap-3 h-48">
              {Object.entries(catData).map(([cat, data]) => (
                <div key={cat} className="flex flex-col items-center gap-2 flex-1">
                  <span className={`text-xs font-black ${dark ? "text-white" : "text-slate-900"}`}>${(data.val/1000).toFixed(1)}K</span>
                  <div className="w-full rounded-t-xl bg-gradient-to-t from-orange-500 to-yellow-400 transition-all duration-700 min-h-2" style={{ height:`${(data.val/maxVal)*160}px` }} />
                  <span className={`text-xs font-semibold text-center ${dark ? "text-slate-400" : "text-slate-500"}`}>{cat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead><tr>{["Category","Items","Total Value","Avg Price"].map(h => <th key={h} className={thC}>{h}</th>)}</tr></thead>
              <tbody className={dark ? "bg-slate-900" : "bg-white"}>
                {Object.entries(catData).map(([cat, data], i) => (
                  <tr key={cat} className={i%2===1 ? dark?"bg-slate-800/50":"bg-slate-50" : ""}>
                    <td className={`${tdC} font-black text-sky-500`}>{cat}</td>
                    <td className={tdC}>{data.qty}</td>
                    <td className={`${tdC} font-bold`}>${data.val.toLocaleString()}</td>
                    <td className={tdC}>${(data.val/data.qty).toFixed(0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button onClick={() => setModal(null)} className="w-full mt-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl border-0 cursor-pointer transition-colors duration-200">Close</button>
        </Overlay>
      )}

      <Footer />
    </div>
  );
}
