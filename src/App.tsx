// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Episodes from "./pages/Episodes";
import Guests from "./pages/guests";
import  Community from "./pages/community";
import Resources from "./pages/resources";
import About from "./pages/about";
import Sponsor from "./pages/sponsor";
import Join from "./pages/join";
function App() {
  return (
        <div className="bg-white text-black dark:bg-black dark:text-white min-h-screen">

    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/episodes" element={<Episodes />} />
        <Route path="/guests" element={<Guests />} />
        <Route path="/community" element={<Community />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/sponsor" element={<Sponsor />} />
        <Route path="/join" element={<Join />} />
      </Routes>
    </BrowserRouter>
        </div>
  );
}

export default App;