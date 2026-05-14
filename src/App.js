import React, { useState } from "react";

import ThemeToggle from "./ThemeToggle";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Standards from "./Standards";
import Technologies from "./Technologies";
import Contact from "./Contact";

const App = () => {
  document.title = "Noah Tech";

  
  const [page, setPage] = useState("home");

  return (
    <div
      className="
        min-h-screen
        bg-white
        dark:bg-[#020617]
        text-slate-900
        dark:text-slate-100
        overflow-x-hidden
        transition-colors
        duration-500
      "
      style={{
        backgroundImage:
          "radial-gradient(rgba(148,163,184,0.15) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* TOGGLE */}
      <ThemeToggle />

      {/* NAVBAR */}
      <header
        className="
          sticky
          top-0
          z-50
          backdrop-blur-md
          bg-white/90
          dark:bg-[#020617]/80
          border-b
          border-slate-100
          dark:border-slate-800
          transition-all
          duration-500
        "
      >
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          
          {/* LOGO */}
          <img
            src="/logoNOA.png"
            alt="Noah Tech"
            className="h-10 w-auto object-contain cursor-pointer"
            onClick={() => setPage("home")}
          />

          {/* MENU */}
          <nav className="hidden md:flex items-center gap-10">
            {[
              { name: "Home", key: "home" },
              { name: "Servicios", key: "services" },
              { name: "Portafolio", key: "portfolio" },
              { name: "Standards", key: "standards" },
              { name: "Tecnologías", key: "tech" },
              { name: "Contacto", key: "contact" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setPage(item.key)}
                className="
                  text-[15px]
                  font-semibold
                  tracking-wide
                  text-slate-600
                  dark:text-slate-300
                  px-4
                  py-2
                  rounded-xl
                  transition-all
                  duration-300
                  hover:bg-[#0F1E3D]
                  hover:text-white
                  dark:hover:bg-blue-600
                "
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* HOME */}
      {page === "home" && (
        <main className="max-w-7xl mx-auto px-8 pt-20 pb-24 grid lg:grid-cols-2 gap-20 items-center">

          {/* IZQUIERDA */}
          <div className="flex flex-col gap-8">

            <div
              className="
                w-fit
                px-5
                py-2
                rounded-full
                border
                border-slate-200
                dark:border-slate-700
                bg-white
                dark:bg-slate-900
                text-[11px]
                font-black
                tracking-[0.25em]
                text-slate-500
                dark:text-slate-400
                shadow-sm
              "
            >
              INGENIERÍA MODERNA • DISEÑO HUMANO
            </div>

            <h1
              className="
                animate-fadeUp
                text-[72px]
                leading-[0.95]
                font-black
                tracking-tight
                text-[#0F1E3D]
                dark:text-white
                max-w-2xl
              "
            >
              Elevando Marcas con{" "}
              <span className="text-[#3B82F6]">
                Código Inteligente
              </span>{" "}
              por Noah Tech
            </h1>

            <p
              className="
                text-[20px]
                leading-relaxed
                text-slate-500
                dark:text-slate-400
                max-w-xl
              "
            >
              Noah Tech crea aplicaciones web personalizadas de alto
              rendimiento y productos digitales sofisticados para
              empresas modernas.
            </p>

            <div className="flex items-center gap-5 pt-2">

              <button
                onClick={() => setPage("portfolio")}
                className="
                  bg-[#0F1E3D]
                  dark:bg-blue-600
                  text-white
                  px-8
                  py-4
                  rounded-2xl
                  font-bold
                  flex
                  items-center
                  gap-3
                  shadow-xl
                  shadow-blue-900/20
                  hover:-translate-y-1
                  hover:shadow-2xl
                  transition-all
                  duration-300
                "
              >
                Ver Proyectos
                <span>→</span>
              </button>

              <button
                onClick={() => setPage("contact")}
                className="
                  border
                  border-slate-200
                  dark:border-slate-700
                  bg-white
                  dark:bg-slate-900
                  px-8
                  py-4
                  rounded-2xl
                  font-bold
                  text-slate-700
                  dark:text-white
                  hover:bg-slate-50
                  dark:hover:bg-slate-800
                  transition-all
                  duration-300
                "
              >
                Contáctanos
              </button>

            </div>
          </div>

          {/* DERECHA */}
          <div className="relative">

            <div className="overflow-hidden rounded-[40px] shadow-2xl border-[10px] border-white dark:border-slate-800">
              <img
                src="/2d.jpg"
                alt="Noah Tech Hero"
                className="w-full h-[620px] object-cover"
              />
            </div>

            {/* CARD FLOTANTE */}
            <div
              className="
                absolute
                -bottom-8
                -left-10
                bg-white/95
                dark:bg-slate-900/90
                backdrop-blur-xl
                border
                border-white
                dark:border-slate-700
                shadow-2xl
                rounded-3xl
                px-6
                py-5
                flex
                items-center
                gap-5
              "
            >
              <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">
                ✓
              </div>

              <div>
                <p className="font-black text-[#0F1E3D] dark:text-white">
                  Lista para Empresas
                </p>

                <p className="text-sm text-slate-400 font-medium">
                  Arquitectura Segura Primero
                </p>
              </div>
            </div>

          </div>
        </main>
      )}

      {/* SECCIONES */}
      {page === "services" && <Services />}
      {page === "portfolio" && <Portfolio />}
      {page === "standards" && <Standards />}
      {page === "tech" && <Technologies />}
      {page === "contact" && <Contact />}

      {/* FOOTER */}
      <footer
        className="
          border-t
          border-slate-200
          dark:border-slate-800
          py-8
          text-center
          text-slate-500
          dark:text-slate-400
        "
      >
        © 2026 Noah Tech — Ingeniería Digital
      </footer>
    </div>
  );
};

export default App;