import { NavLink } from "react-router"
import { useState } from "react"
import "./style.css"
import {
  FaEnvelope, FaFolder, FaHome, FaInfoCircle,
  FaDownload, FaBars, FaTimes
} from "react-icons/fa"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 font-bold font-serif hover:text-yellow-500 hover:underline transition-colors ${
      isActive ? "text-yellow-500 underline" : "text-white"
    }`

  return (
    <div className="sticky top-0 z-50 bg-zinc-900/95 backdrop-blur-md border-b border-yellow-500/20">
      <nav className="flex flex-wrap items-center gap-4 px-4 sm:px-8 py-4">

        {/* Logo */}
        <NavLink to="/" onClick={closeMenu}>
          <h1 className="text-yellow-500 font-bold text-2xl sm:text-3xl font-serif tracking-widest
            [text-shadow:0_0_10px_#facc15,0_0_25px_#eab308]">
            MANISHA
          </h1>
        </NavLink>

        {/* Hamburger — mobile only */}
        <button
          className="ml-auto sm:hidden text-white text-2xl p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Nav Links */}
        <ul className={`
          ${menuOpen ? "flex" : "hidden"} sm:flex
          flex-col sm:flex-row
          items-start sm:items-center
          gap-4 sm:gap-6
          w-full sm:w-auto
          sm:ml-auto
          pb-3 sm:pb-0
          text-yellow-500
        `}>
          <li>
            <NavLink to="/" className={linkClass} onClick={closeMenu}>
              <FaHome className="text-sm" /> HOME
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass} onClick={closeMenu}>
              <FaInfoCircle className="text-sm" /> ABOUT
            </NavLink>
          </li>
          <li>
            <NavLink to="/skill" className={linkClass} onClick={closeMenu}>
              <FaFolder className="text-sm" /> SKILLS
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={linkClass} onClick={closeMenu}>
              <FaEnvelope className="text-sm" /> CONTACT
            </NavLink>
          </li>
          {/* <li>
            <a
              href="/manisha.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center gap-2 h-10 px-5 rounded-b-md font-bold font-serif
                bg-black  transition-all
                hover:scale-105 hover:shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04]"
            >
              View CV <FaDownload />
            </a>
          </li> */}
        </ul>

      </nav>
    </div>
  )
}
