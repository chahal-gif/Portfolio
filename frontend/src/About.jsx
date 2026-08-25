import me from "./assets/me.jpg"
import "./style.css"

export default function About() {
  return (
    <div className="px-4 sm:px-8 lg:px-12 py-8 lg:py-10">

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl text-gray-100 font-bold font-serif text-center tracking-widest mb-8
        [text-shadow:0_0_10px_#facc15,0_0_25px_#eab308] glow">
        ABOUT ME
      </h1>

      {/* Grid */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">

        {/* Card */}
        <div className="flex-1 w-full backdrop-blur-md rounded-2xl border border-yellow-500/40 p-6 sm:p-8
          bg-white/5">
          <h2 className="text-yellow-500 text-lg sm:text-xl font-bold font-serif tracking-wide mb-6">
            FULL STACK DEVELOPER
          </h2>

          <div className="text-gray-200 font-serif leading-relaxed space-y-4 text-sm sm:text-base">
            <p>
              Hi. I'm{" "}
              <span className="text-yellow-400 font-bold text-lg">Manisha</span>,
              a passionate web developer who enjoys building modern and responsive web applications.
              I love turning ideas into real digital experiences.
            </p>
            <p>
              I mainly work with{" "}
              <span className="text-yellow-400 font-bold">
                React, JavaScript, MongoDB, Express, Atlas and Tailwind CSS
              </span>
              . I'm always learning new technologies and improving my skills to create better user experiences.
            </p>
            <p>
              My journey into tech didn't begin with a textbook — it began with curiosity. I wanted to
              understand how websites worked, how data told stories, and how lines of code could build
              something real and useful. That curiosity became obsession, and that obsession became a
              career path I'm fully committed to.
            </p>
          </div>
        </div>

        {/* Photo */}
        <img
          src={me}
          alt="Manisha"
          className="w-44 sm:w-56 lg:w-64 rounded-2xl object-cover flex-shrink-0
            shadow-[0_0_20px_#eab308]"
        />
      </div>
    </div>
  )
}
