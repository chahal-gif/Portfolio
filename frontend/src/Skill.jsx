import me from "./assets/me.jpg"
import { useState } from "react"
import { FaCode, FaGlobe, FaDatabase, FaTools } from "react-icons/fa"

export default function Skill() {
  const [showSkill, setShowSkill] = useState(false)
  const [activeSkill, setActiveSkill] = useState("")

  const skills = {
    language: {
      icon: <FaCode />,
      label: "LANGUAGE",
      items: ["HTML", "CSS", "C", "C++", "JavaScript", "Python"],
    },
    web: {
      icon: <FaGlobe />,
      label: "WEB DEVELOPMENT",
      items: ["React", "Tailwind CSS", "JavaScript", "EJS", "Express", "Node.js"],
    },
    tools: {
      icon: <FaTools />,
      label: "TOOLS",
      items: ["VS Code", "Git", "GitHub"],
    },
    database: {
      icon: <FaDatabase />,
      label: "DATABASE",
      items: ["MongoDB Compass", "MongoDB Atlas"],
    },
  }

  const handleSkill = (key) => {
    setActiveSkill(prev => (prev === key ? "" : key))
  }

  /* ── Welcome Modal ── */
  if (!showSkill) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
        <div className="w-full max-w-sm rounded-2xl border border-yellow-500 bg-[#030f1e]
          px-6 sm:px-10 py-8 sm:py-10 text-center
          shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04]">
          <h1 className="text-white font-bold font-serif text-lg sm:text-xl mt-4 sm:mt-6">
            Welcome to Skill section 👋
          </h1>
          <p className="text-white font-serif mt-3 text-sm sm:text-base">
            Please click on them to see all skills in detail
          </p>
          <button
            onClick={() => setShowSkill(true)}
            className="text-black font-bold border-2 border-yellow-500 h-10 w-20 mt-6
              bg-yellow-500 rounded-2xl hover:scale-105 transition-transform">
            OK
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 sm:px-8 lg:px-12 py-8 lg:py-10">

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl text-gray-100 font-bold font-serif text-center tracking-widest mb-8
        [text-shadow:0_0_10px_#facc15,0_0_25px_#eab308] glow">
        SKILLS
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">

        {/* Left — Buttons + Detail */}
        <div className="flex-1 w-full">

          {/* Skill Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(skills).map(([key, s]) => (
              <button
                key={key}
                onClick={() => handleSkill(key)}
                className={`flex items-center gap-3 h-14 px-5 rounded-2xl border-2 border-yellow-500
                  font-bold font-serif text-lg transition-all
                  ${activeSkill === key
                    ? "bg-yellow-500/20 text-yellow-400 shadow-[0_0_10px_#facc15,0_0_25px_#eab308]"
                    : "text-white hover:bg-yellow-500/10 hover:text-yellow-400"
                  }`}
              >
                <span className="text-yellow-500">{s.icon}</span>
                {s.label}
              </button>
            ))}
          </div>

          {/* Detail Panel */}
          {activeSkill && (
            <div className="mt-6 border-2 border-yellow-500 rounded-2xl p-6
              backdrop-blur-md bg-yellow-500/5
              shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04]
              animate-fadeIn">
              <h3 className="text-yellow-400 font-bold font-serif text-xl mb-4 flex items-center gap-2">
                <span>{skills[activeSkill].icon}</span>
                {skills[activeSkill].label}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills[activeSkill].items.map(item => (
                  <span key={item}
                    className="bg-yellow-500/10 border border-yellow-500/40 text-white
                      px-4 py-1.5 rounded-full text-sm font-semibold">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {!activeSkill && (
            <div className="mt-6 border-2 border-yellow-500/20 rounded-2xl p-6 text-center">
              <p className="text-yellow-500/50 font-serif text-sm sm:text-base">
                👆 Click a category to see skills
              </p>
            </div>
          )}
        </div>

        {/* Right — Photo */}
        <img
          src={me}
          alt="Manisha"
          className="w-44 sm:w-56 lg:w-64 rounded-2xl object-cover flex-shrink-0
            shadow-[0_0_20px_#eab308] mx-auto lg:mx-0"
        />
      </div>
    </div>
  )
}
