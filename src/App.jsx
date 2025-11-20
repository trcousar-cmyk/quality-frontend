import Navbar from "./components/Navbar/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/about";
import Contact from "./pages/contact";
import SendCase from "./pages/sendcase";
import Pricing from "./pages/pricing";
import BackToTopButton from "./components/BackToTopButton";


function App() {
  return (
   <div className="app">
      <ScrollToTop /> {/* always resets scroll on route change */}
      <Navbar /> {/* ✅ Make sure this is here */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/sendcase" element={<SendCase />} />
      </Routes>
      <BackToTopButton /> {/* 👈 always visible after scroll */}

    </div>
  );
}

export default App;
