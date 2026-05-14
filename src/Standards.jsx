import {
  Zap,
  ShieldCheck,
  Sparkles,
  Network,
} from "lucide-react";

const standards = [
  {
    title: "Rendimiento",
    icon: <Zap size={34} />,
    desc: "Tiempos de carga de sub-segundos y Core Web Vitals perfectos en todas las plataformas.",
    extra:
      "Implementamos renderizado SSR y optimización mediante CDN para garantizar una interactividad instantánea bajo cualquier carga.",
    className: "md:col-span-2",
  },

  {
    title: "Seguridad",
    icon: <ShieldCheck size={34} />,
    desc: "Código listo para cumplimiento SOC2 y protocolos rigurosos de pruebas de penetración.",
    extra:
      "Blindamos cada capa con cifrado AES-256 y monitoreo proactivo contra vulnerabilidades en tiempo real.",
    className: "md:row-span-2",
  },

  {
    title: "Estrategia",
    icon: <Sparkles size={34} />,
    desc: "Análisis de mercado profundo integrado en cada decisión arquitectónica.",
    extra:
      "Diseñamos arquitecturas escalables alineadas con objetivos empresariales a largo plazo.",
    className: "",
  },

  {
    title: "Soporte",
    icon: <Network size={34} />,
    desc: "Monitoreo de infraestructura 24/7 y gestores de éxito técnico dedicados.",
    extra:
      "Garantizamos 99.9% uptime mediante redundancia automática y soporte prioritario.",
    className: "",
  },
];

const StandardCard = ({
  title,
  desc,
  extra,
  icon,
  className,
  index,
}) => {
  return (
    <div
      className={`
        relative
        group
        overflow-hidden
        rounded-[34px]
        ${className}
        animate-fadeUp
      `}
      style={{
        animationDelay: `${index * 120}ms`,
      }}
    >
      {/* Glow */}
      <div
        className="
          absolute
          -inset-[1px]
          rounded-[34px]
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-700
          bg-gradient-to-r
          from-blue-500
          via-cyan-400
          to-blue-600
          blur-xl
        "
      />

      {/* CARD */}
      <div
        className="
          relative
          h-full
          p-8
          rounded-[34px]
          bg-[#0F172A]/80
          backdrop-blur-xl
          border
          border-white/10
          transition-all
          duration-500
          group-hover:-translate-y-2
        "
      >
        {/* GRID DOTS */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.05]
            bg-[radial-gradient(#ffffff_1px,transparent_1px)]
            [background-size:18px_18px]
          "
        />

        {/* ICON */}
        <div
          className="
            relative
            mb-7
            w-fit
            p-4
            rounded-2xl
            bg-blue-500/10
            text-blue-400
            transition-all
            duration-300
            group-hover:bg-blue-600
            group-hover:text-white
            group-hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]
          "
        >
          {icon}
        </div>

        {/* CONTENT */}
        <div className="relative z-10">
          <h3
            className="
              text-2xl
              font-black
              tracking-tight
              text-white
              mb-5
            "
          >
            {title}
          </h3>

          <p
            className="
              text-slate-300
              leading-relaxed
              text-[15px]
              mb-5
            "
          >
            {desc}
          </p>

          <p
            className="
              text-slate-400
              leading-relaxed
              text-sm
            "
          >
            {extra}
          </p>
        </div>
      </div>
    </div>
  );
};

export default function Standards() {
  return (
    <section
      className="
        relative
        py-32
        overflow-hidden
        bg-[#020617]
      "
    >
      {/* BACKGROUND */}
      <div
        className="
          absolute
          inset-0
          opacity-20
          bg-[radial-gradient(#1e3a8a_1px,transparent_1px)]
          [background-size:24px_24px]
        "
      />

      {/* BLUE GLOW */}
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
        {/* HEADER */}
        <div className="max-w-3xl mb-20">
          <p
            className="
              text-blue-400
              font-black
              tracking-[0.25em]
              text-xs
              mb-5
            "
          >
            EL ESTÁNDAR NOAH TECH
          </p>

          <h2
            className="
              text-5xl
              md:text-6xl
              font-black
              leading-tight
              text-white
              mb-6
            "
          >
            Ingeniería Premium para Empresas Modernas
          </h2>

          {/* UNDERLINE */}
          <div
            className="
              w-32
              h-1
              rounded-full
              bg-gradient-to-r
              from-blue-500
              to-cyan-400
            "
          />

          <p
            className="
              mt-8
              text-xl
              leading-relaxed
              text-slate-400
              max-w-2xl
            "
          >
            Creamos experiencias digitales con estándares de
            rendimiento, seguridad y escalabilidad comparables con
            plataformas globales de alto tráfico.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid md:grid-cols-3 gap-7 auto-rows-[280px]">
          {standards.map((item, index) => (
            <StandardCard
              key={index}
              {...item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}