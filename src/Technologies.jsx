import { useState } from "react";

import {
  Code2,
  Database,
  Cloud,
  GitBranch,
  Braces,
  Palette,
  Container,
} from "lucide-react";

// ... otros imports
import { 
  SiReact, 
  SiTailwindcss, 
  SiVuedotjs, 
  SiNodedotjs, 
  SiPython, 
  SiMongodb, 
  SiDocker, 
  SiKubernetes, 
  SiFigma, 
  SiJavascript 
} from "react-icons/si";

// El que encontramos juntos:
import { BiLogoAws } from "react-icons/bi";

const stack = {
  frontend: [
    {
      name: "React",
      icon: <SiReact size={42} className="text-cyan-400" />,
      description:
        "Librería líder para interfaces dinámicas con arquitectura basada en componentes de alto rendimiento.",
    },
    {
      name: "Tailwind",
      icon: <SiTailwindcss size={42} className="text-sky-400" />,
      description:
        "Framework utility-first para construir interfaces modernas ultra rápidas y escalables.",
    },
    {
      name: "React Native",
      icon: <SiReact size={42} className="text-cyan-400" />,
      description:
        "Desarrollo móvil multiplataforma con rendimiento nativo y experiencia consistente.",
    },
    {
      name: "Vue.js",
      icon: <SiVuedotjs size={42} className="text-green-400" />,
      description:
        "Framework progresivo optimizado para experiencias frontend ligeras e interactivas.",
    },
  ],

  backend: [
    {
      name: "Node.js",
      icon: <SiNodedotjs size={42} className="text-green-500" />,
      description:
        "Entorno backend asincrónico ideal para arquitecturas escalables y APIs modernas.",
    },
    {
      name: "Python",
      icon: <SiPython size={42} className="text-yellow-400" />,
      description:
        "Lenguaje robusto para automatización, IA, data engineering y sistemas backend.",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb size={42} className="text-green-400" />,
      description:
        "Base de datos NoSQL flexible diseñada para alto rendimiento y escalabilidad horizontal.",
    },
  ],

  cloud: [
    {
    name: "AWS",
    icon: <BiLogoAws size={42} className="text-orange-400" />,
    description: "Infraestructura cloud empresarial para despliegues globales altamente disponibles.",
  },
    {
      name: "Docker",
      icon: <SiDocker size={42} className="text-blue-400" />,
      description:
        "Contenerización moderna para entornos consistentes y despliegues rápidos.",
    },
    {
      name: "Kubernetes",
      icon: <SiKubernetes size={42} className="text-blue-500" />,
      description:
        "Orquestación avanzada de microservicios y aplicaciones distribuidas.",
    },
  ],
};

const tools = [
  {
    name: "Git",
    icon: <GitBranch size={24} />,
    description:
      "Versionado distribuido para colaboración y control total del código.",
  },
  {
    name: "Figma",
    icon: <SiFigma size={24} className="text-pink-400" />,
    description:
      "Plataforma colaborativa de diseño UI/UX y prototipado premium.",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript size={24} className="text-yellow-300" />,
    description:
      "Lenguaje esencial para experiencias frontend modernas e interactivas.",
  },
  {
    name: "CSS3",
    icon: <Palette size={24} />,
    description:
      "Motor visual para interfaces avanzadas y sistemas responsivos.",
  },
  {
    name: "Docker",
    icon: <SiDocker size={24} className="text-blue-400" />,
    description:
      "Virtualización ligera para entornos consistentes y portables.",
  },
  {
    name: "AWS",
    icon: <BiLogoAws size={24} className="text-orange-400" />,
    description: "Cloud enterprise con escalabilidad y resiliencia global.",
  },
];

// ... El resto del componente TechCard, ToolCard y Technologies se mantiene igual

const TechCard = ({ tech }) => {
  return (
    <div className="group h-36 w-full [perspective:1000px]">
      <div
        className="
          relative
          h-full
          w-full
          rounded-3xl
          transition-all
          duration-700
          [transform-style:preserve-3d]
          group-hover:[transform:rotateY(180deg)_translateY(-6px)]
        "
      >
        {/* FRONT */}
        <div
          className="
            absolute
            inset-0
            rounded-3xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            shadow-[0_0_40px_rgba(59,130,246,0.08)]
            flex
            flex-col
            items-center
            justify-center
            backface-hidden
            overflow-hidden
          "
        >
          {/* glow */}
          <div
            className="
              absolute
              w-32
              h-32
              bg-blue-500/10
              blur-3xl
              opacity-0
              group-hover:opacity-100
              transition-all
              duration-500
            "
          />

          <div className="text-4xl relative z-10">
            {tech.icon}
          </div>

          <span
            className="
              mt-4
              font-black
              text-white
              text-lg
              tracking-tight
              relative
              z-10
            "
          >
            {tech.name}
          </span>
        </div>

        {/* BACK */}
        <div
          className="
            absolute
            inset-0
            rounded-3xl
            bg-[#0F172A]
            border
            border-blue-500/20
            p-5
            flex
            items-center
            justify-center
            text-center
            [transform:rotateY(180deg)]
            backface-hidden
          "
        >
          <p className="text-sm leading-relaxed text-slate-300 font-medium">
            {tech.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const ToolCard = ({ tool }) => {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        p-5
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-500
          bg-gradient-to-r
          from-blue-500/10
          to-cyan-400/10
        "
      />

      <div className="relative flex items-start gap-4">
        <div
          className="
            p-3
            rounded-xl
            bg-blue-500/10
            text-blue-400
          "
        >
          {tool.icon}
        </div>

        <div>
          <h4 className="font-bold text-white mb-2">
            {tool.name}
          </h4>

          <p className="text-sm leading-relaxed text-slate-400">
            {tool.description}
          </p>
        </div>
      </div>
    </div>
  );
};
const categoryConfig = {
  frontend: {
    title: "Frontend",
    icon: <Code2 size={26} />,
  },
  backend: {
    title: "Backend",
    icon: <Database size={26} />,
  },
  cloud: {
    title: "Cloud & DevOps",
    icon: <Cloud size={26} />,
  },
};

export default function Technologies() {
  const [active, setActive] = useState("all");

  return (
    <section className="relative py-32 bg-[#020617] overflow-hidden">
      {/* GRID BACKGROUND */}
      <div
        className="
          absolute
          inset-0
          opacity-20
          bg-[radial-gradient(#1e40af_1px,transparent_1px)]
          [background-size:22px_22px]
        "
      />

      {/* BACKGROUND GLOW */}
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
          <p className="text-blue-400 font-black tracking-[0.25em] text-xs mb-5">
            STACK TECNOLÓGICO
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
            Tecnología Diseñada para Escalar
          </h2>

          <div className="w-32 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

          <p className="mt-8 text-xl leading-relaxed text-slate-400">
            Construimos productos digitales utilizando arquitecturas modernas,
            herramientas de clase enterprise y workflows optimizados para alto rendimiento.
          </p>
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-4 mb-16">
          {["all", "frontend", "backend", "cloud"].map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`
                px-6
                py-3
                rounded-2xl
                font-bold
                transition-all
                duration-300
                ${
                  active === item
                    ? "bg-blue-600 text-white"
                    : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
                }
              `}
            >
              {item === "all"
                ? "Todas"
                : categoryConfig[item]?.title}
            </button>
          ))}
        </div>

        {/* STACK GRID */}
        <div className="grid lg:grid-cols-3 gap-10">
          {Object.entries(stack).map(([key, techs]) => {
            if (active !== "all" && active !== key) return null;

            return (
              <div key={key}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="text-blue-400">
                    {categoryConfig[key].icon}
                  </div>

                  <h3 className="text-2xl font-black text-white">
                    {categoryConfig[key].title}
                  </h3>
                </div>

                <div className="grid gap-6">
                  {techs.map((tech, index) => (
                    <TechCard key={index} tech={tech} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* TOOLS SECTION */}
        <div className="mt-32">
          <div className="mb-14">
            <p className="text-blue-400 font-black tracking-[0.25em] text-xs mb-4">
              DEVELOPMENT TOOLKIT
            </p>

            <h3 className="text-4xl font-black text-white mb-5">
              Herramientas de Desarrollo
            </h3>

            <p className="text-lg text-slate-400 max-w-3xl leading-relaxed">
              Ecosistema de herramientas premium utilizado diariamente
              para diseñar, desarrollar y desplegar productos digitales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <ToolCard key={index} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}