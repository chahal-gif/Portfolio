import "./style.css"
import { Route, Routes } from "react-router"
import Navbar from "./Navbar.jsx"
import Home from "./Home.jsx"
import Contact from "./Contact.jsx"
import Skill from "./Skill.jsx"
import About from "./About.jsx"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-2 sm:px-4">
      <div className="w-full sm:w-[90%] min-h-[90vh] h-auto sm:h-[90vh] bg-zinc-900/80 border border-yellow-500 rounded-2xl
        backdrop-blur-md shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04] overflow-y-auto">
        <Navbar />
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/about"   element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/skill"   element={<Skill />} />
        </Routes>
      </div>
    </div>
  )
}
