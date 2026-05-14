import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { RiInstagramLine } from "react-icons/ri";
import { GrLinkedin } from "react-icons/gr";
import { FaGithub } from "react-icons/fa";

import { motion } from "framer-motion";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    // Simulación temporal
    setTimeout(() => {
      setLoading(false);
      alert("Solicitud enviada correctamente.");
    }, 2000);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020617] py-32">
      {/* GRID BG */}
      <div
        className="
          absolute
          inset-0
          opacity-20
          bg-[radial-gradient(#1e40af_1px,transparent_1px)]
          [background-size:22px_22px]
        "
      />

      {/* GLOW */}
      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[700px]
          h-[500px]
          bg-blue-600/20
          blur-[140px]
        "
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            shadow-2xl
          "
        >
          <div className="grid lg:grid-cols-2">
            {/* LEFT */}
            <div
              className="
                relative
                overflow-hidden
                bg-white
                p-12
                lg:p-16
              "
            >
              {/* IMAGE BG */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-10
                  bg-cover
                  bg-center
                "
                style={{
                  backgroundImage:
                    "url('/contact-bg.jpg')",
                }}
              />

              <div className="relative z-10">
                <p className="text-blue-600 font-black tracking-[0.25em] text-xs mb-5">
                  CONTACTO
                </p>

                <h2 className="text-5xl font-black leading-tight text-[#0F1E3D] mb-6">
                  Inicia Tu Proyecto
                </h2>

                <p className="text-slate-600 text-lg leading-relaxed mb-12 max-w-lg">
                  Asóciate con nosotros para construir tu
                  producto digital de próxima generación.
                </p>

                {/* CONTACT INFO */}
                <div className="space-y-8">
                  <div className="flex items-start gap-5">
                    <div className="p-4 rounded-2xl bg-blue-100 text-blue-600">
                      <Mail size={22} />
                    </div>

                    <div>
                      <p className="font-black text-[#0F1E3D] mb-1">
                        Email
                      </p>

                      <p className="text-slate-500">
                        cvilca.sam@gmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="p-4 rounded-2xl bg-blue-100 text-blue-600">
                      <Phone size={22} />
                    </div>

                    <div>
                      <p className="font-black text-[#0F1E3D] mb-1">
                        Llamada
                      </p>

                      <p className="text-slate-500">
                        +51 937050119
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="p-4 rounded-2xl bg-blue-100 text-blue-600">
                      <MapPin size={22} />
                    </div>

                    <div>
                      <p className="font-black text-[#0F1E3D] mb-1">
                        Sede
                      </p>

                      <p className="text-slate-500">
                        Lima, Perú
                      </p>
                    </div>
                  </div>
                </div>

                {/* SOCIALS */}
                <div className="mt-16">
                  <p className="font-black text-[#0F1E3D] mb-6">
                    Conéctate con nosotros
                  </p>

                  <div className="flex items-center gap-5">
  {/* INSTAGRAM */}
  <a
    href="https://www.instagram.com/noahtech.oficial"
    target="_blank"
    rel="noopener noreferrer"
    className="
      p-4
      rounded-2xl
      bg-slate-100
      text-slate-700
      hover:bg-blue-600
      hover:text-white
      transition-all
      duration-300
    "
  >
    <RiInstagramLine size={22} />
  </a>

  {/* LINKEDIN */}
  <a
    href="https://www.linkedin.com/company/noahtechsolutions/about/"
    target="_blank"
    rel="noopener noreferrer"
    className="
      p-4
      rounded-2xl
      bg-slate-100
      text-slate-700
      hover:bg-blue-600
      hover:text-white
      transition-all
      duration-300
    "
  >
    <GrLinkedin size={22} />
  </a>

  {/* GITHUB */}
  <a
    href="https://github.com/Crisba05"
    target="_blank"
    rel="noopener noreferrer"
    className="
      p-4
      rounded-2xl
      bg-slate-100
      text-slate-700
      hover:bg-blue-600
      hover:text-white
      transition-all
      duration-300
    "
  >
    <FaGithub size={22} />
  </a>
</div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div
              className="
                relative
                bg-gradient-to-br
                from-[#0F1E3D]
                to-[#020617]
                p-12
                lg:p-16
              "
            >
              {/* GLOW */}
              <div
                className="
                  absolute
                  top-10
                  right-10
                  w-52
                  h-52
                  bg-blue-500/20
                  blur-[120px]
                "
              />

              <div className="relative z-10">
                <p className="text-blue-400 font-black tracking-[0.25em] text-xs mb-5">
                  SOLICITUD
                </p>

                <h3 className="text-4xl font-black text-white mb-12">
                  Cuéntanos sobre tu visión
                </h3>

                {/* FORM */}
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* NAME */}
                  <div>
                    <input
                      type="text"
                      placeholder="Nombre Completo"
                      required
                      className="
                        w-full
                        rounded-2xl
                        bg-white
                        px-5
                        py-4
                        text-slate-900
                        outline-none
                        border
                        border-transparent
                        focus:border-blue-500
                        transition-all
                      "
                    />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <input
                      type="email"
                      placeholder="Email Corporativo"
                      required
                      className="
                        w-full
                        rounded-2xl
                        bg-white
                        px-5
                        py-4
                        text-slate-900
                        outline-none
                        border
                        border-transparent
                        focus:border-blue-500
                        transition-all
                      "
                    />
                  </div>

                  {/* SELECT */}
                  <div>
                    <select
                      required
                      className="
                        w-full
                        rounded-2xl
                        bg-white
                        px-5
                        py-4
                        text-slate-900
                        outline-none
                        border
                        border-transparent
                        focus:border-blue-500
                        transition-all
                      "
                    >
                      <option>
                        Aplicación Web Empresarial
                      </option>

                      <option>
                        Plataforma E-commerce
                      </option>

                      <option>
                        Desarrollo SaaS
                      </option>

                      <option>
                        Consultoría Cloud
                      </option>
                    </select>
                  </div>

                  {/* TEXTAREA */}
                  <div>
                    <textarea
                      rows="6"
                      placeholder="Alcance del Proyecto"
                      required
                      className="
                        w-full
                        rounded-2xl
                        bg-white
                        px-5
                        py-4
                        text-slate-900
                        outline-none
                        border
                        border-transparent
                        focus:border-blue-500
                        transition-all
                        resize-none
                      "
                    />
                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="
                      w-full
                      rounded-2xl
                      bg-blue-600
                      px-8
                      py-5
                      text-white
                      font-black
                      shadow-2xl
                      shadow-blue-900/30
                      hover:scale-[1.02]
                      hover:bg-blue-500
                      transition-all
                      duration-300
                    "
                  >
                    {loading
                      ? "Enviando..."
                      : "Iniciar Asociación"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}