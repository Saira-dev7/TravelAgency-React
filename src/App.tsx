import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect, createContext, useContext } from "react";
import Home      from "./pages/Home/page";
import Dashboard from "./pages/Dashboard/page";
import Login     from "./pages/Login/page";
import Register  from "./pages/Register/page";
import Cart      from "./pages/Cart/page";
import Reviews   from "./pages/Reviews/page";
import About     from "./pages/About/page";
import Profile   from "./pages/Profile/page";
import Contact   from "./pages/Contact/page";
import Services  from "./pages/Services/page";
import Stock     from "./pages/Stock/page";

export const ThemeCtx = createContext<{ dark: boolean; toggle: () => void }>({ dark: false, toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  useEffect(() => {
    dark ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <ThemeCtx.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      <Router>
        <Routes>
          <Route path="/"          element={<Home />}      />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login"     element={<Login />}     />
          <Route path="/register"  element={<Register />}  />
          <Route path="/cart"      element={<Cart />}      />
          <Route path="/reviews"   element={<Reviews />}   />
          <Route path="/about"     element={<About />}     />
          <Route path="/profile"   element={<Profile />}   />
          <Route path="/contact"   element={<Contact />}   />
          <Route path="/services"  element={<Services />}  />
          <Route path="/stock"     element={<Stock />}     />
        </Routes>
      </Router>
    </ThemeCtx.Provider>
  );
}
