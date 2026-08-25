import { useState } from "react"
import { HiOutlineMail } from "react-icons/hi"
import { FaUser, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    text: "",
  })

  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim()) {
      alert("Name and Email are required!")
      return
    }

    setSending(true)

    try {
      const formData = new URLSearchParams()

      formData.append("form-name", "contact")
      formData.append("name", form.name)
      formData.append("email", form.email)
      formData.append("text", form.text)

      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      })

      if (!response.ok) {
        throw new Error("Failed to submit form")
      }

      alert("Message sent successfully! 🎉")

      setForm({
        name: "",
        email: "",
        text: "",
      })
    } catch (error) {
      console.error(error)
      alert("Failed to send message")
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    "w-full h-12 bg-transparent border-2 border-yellow-500 rounded-2xl pl-5 text-white placeholder-gray-500 outline-none focus:shadow-[0_0_10px_#facc15] transition-shadow"

  return (
    <div className="px-4 sm:px-8 lg:px-12 py-8 lg:py-10">

      {/* Title */}
      <h1
        className="text-2xl sm:text-3xl text-gray-100 font-bold font-serif text-center tracking-widest mb-8
        [text-shadow:0_0_10px_#facc15,0_0_25px_#eab308] glow"
      >
        CONTACT ME
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">

        {/* Form Card */}
        <div
          className="rounded-2xl border-2 border-yellow-500 p-6 sm:p-8 backdrop-blur-md
          shadow-[0_0_20px_rgba(234,179,8,0.4)]
          hover:shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04]
          hover:scale-[1.02] transition-all"
        >

          <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >

            {/* Required by Netlify */}
            <input type="hidden" name="form-name" value="contact" />

            {/* Honeypot */}
            <input
              type="hidden"
              name="bot-field"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className={inputClass}
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />

            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className={inputClass}
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />

            <input
              type="text"
              name="text"
              placeholder="Any suggestion"
              className={inputClass}
              value={form.text}
              onChange={(e) =>
                setForm({
                  ...form,
                  text: e.target.value,
                })
              }
            />

            <button
              type="submit"
              disabled={sending}
              className="h-12 w-full bg-yellow-500 text-black font-bold font-serif rounded-2xl text-xl
              hover:scale-105 hover:shadow-[0_0_10px_#facc15,0_0_25px_#eab308]
              transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? "SENDING..." : "SUBMIT"}
            </button>

          </form>
        </div>

        {/* Info Card */}
        <div
          className="rounded-2xl border-2 border-yellow-500 p-6 sm:p-8 backdrop-blur-md
          shadow-[0_0_20px_rgba(234,179,8,0.4)]
          hover:shadow-[0_0_10px_#facc15,0_0_25px_#eab308,0_0_50px_#ca8a04]
          hover:scale-[1.02] transition-all"
        >

          <h2 className="text-yellow-500 text-2xl sm:text-3xl font-bold font-serif flex items-center gap-3 mb-5">
            <FaUser />
            Get in Touch
          </h2>

          <hr className="border-none h-px bg-gray-600 mb-6" />

          <div className="flex flex-col gap-5">

            <div className="flex items-start gap-4">
              <HiOutlineMail className="text-yellow-500 text-3xl flex-shrink-0 mt-1" />

              <div>
                <h3 className="text-white font-bold font-serif text-lg">
                  EMAIL
                </h3>

                <p className="text-gray-300 text-sm sm:text-base">
                  chahalmanisha145@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-yellow-500 text-2xl flex-shrink-0 mt-1" />

              <div>
                <h3 className="text-white font-bold font-serif text-lg">
                  Phone Number
                </h3>

                <p className="text-gray-300 text-sm sm:text-base">
                  7876669745
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-yellow-500 text-3xl flex-shrink-0 mt-1" />

              <div>
                <h3 className="text-white font-bold font-serif text-lg">
                  Location
                </h3>

                <p className="text-gray-300 text-sm sm:text-base">
                  Una, Himachal Pradesh
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}