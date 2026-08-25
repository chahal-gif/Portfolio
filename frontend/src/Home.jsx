import me from "./assets/me.jpg"
import { NavLink } from "react-router"
import "./style.css"
import { FaLinkedinIn, FaGithub, FaEnvelope, FaUser, FaDownload } from "react-icons/fa"

export default function Home() {
  return (
    <div className="px-4 sm:px-8 lg:px-12 py-8 lg:py-10">

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16">

        {/* Text */}
        <div className="flex-1 w-full">
          <h2 className="text-white text-xl sm:text-2xl font-bold font-serif">Hello I am</h2>
          <h1 className="text-yellow-500 ml-4 text-4xl sm:text-5xl font-serif font-black tracking-widest
            [text-shadow:0_0_15px_#eab308]">
            MANISHA
          </h1>
          <h2 className="text-yellow-500 ml-4 text-lg sm:text-2xl mt-1 tracking-wide">
            — Fullstack Developer —
          </h2>

          <p className="text-white font-serif mt-6 leading-relaxed text-sm sm:text-base">
            I'm a detail-oriented Full Stack Developer currently pursuing my BTech in Computer Science
            Engineering at HIMTU, with a strong passion for building clean, functional, and user-friendly
            web applications. Skilled in both frontend and backend development, I work with technologies
            like HTML, CSS, JavaScript, React, Node.js, and MongoDB to turn ideas into real, working
            products. I enjoy solving problems through code, learning new technologies, and continuously
            improving my craft. With a growth-driven mindset and strong fundamentals in computer science,
            I aim to build software that is efficient, scalable, and genuinely useful.
          </p>

         {/* Socials + Contact */}
<div className="flex flex-wrap items-center gap-5 mt-8">
  <a href="http://www.linkedin.com/in/manisha-chahal-a43969374"
    target="_blank" rel="noopener noreferrer">
    <FaLinkedinIn style={{ color: "#facc15", width: "32px", height: "32px" }} />
  </a>
  <a href="https://github.com/chahal-gif"
    target="_blank" rel="noopener noreferrer">
    <FaGithub style={{ color: "#facc15", width: "32px", height: "32px" }} />
  </a>
  <a href="mailto:chahalmanisha145@gmail.com">
    <FaEnvelope style={{ color: "#facc15", width: "32px", height: "32px" }} />
  </a>

  <NavLink to="/contact"
    className="flex items-center gap-2 h-10 px-5 bg-yellow-500 rounded-b-md font-bold font-serif
      text-black transition-all hover:scale-105
      hover:shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04]">
    <FaUser style={{ color: "#000" }} /> Contact
  </NavLink>
      <a href="/manisha.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 h-10 px-5 rounded-b-md font-bold font-serif
      border-2 border-yellow-500 text-yellow-500 bg-yellow-500 transition-all hover:scale-105
      hover:bg-yellow-500 hover:text-black
      hover:shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04]">
    <FaDownload style={{ color: "inherit" }} /> View CV
  </a>

  
</div>
</div>

        {/* Photo */}
        <img
          src={me}
          alt="Manisha"
          className="w-44 sm:w-56 lg:w-64 rounded-2xl object-cover
            shadow-[0_0_20px_#eab308] flex-shrink-0"
        />
      </div>

      {/* Stats */}
      <div className="flex flex-wrap items-center gap-4 sm:gap-8 mt-10 pt-6
        border-t border-yellow-500/20">

        <div>
          <p className="text-white font-bold font-serif text-xl sm:text-2xl">FRESHER</p>
          <p className="text-gray-400 text-sm">open to work</p>
        </div>

        <div className="hidden sm:block h-7 w-px bg-yellow-500 opacity-60" />

        <div>
          <p className="text-white font-bold font-serif text-xl sm:text-2xl">1000+</p>
          <p className="text-gray-400 text-sm">hours of learning</p>
        </div>

        <div className="hidden sm:block h-7 w-px bg-yellow-500 opacity-60" />

        <div>
          <p className="text-white font-bold font-serif text-xl sm:text-2xl">10+</p>
          <p className="text-gray-400 text-sm">skills learned</p>
        </div>

        <div className="hidden sm:block h-7 w-px bg-yellow-500 opacity-60" />

        <div>
          <p className="text-white font-bold font-serif text-xl sm:text-2xl">20+</p>
          <p className="text-gray-400 text-sm">certificates earned</p>
        </div>
      </div>

    </div>
  )
}
