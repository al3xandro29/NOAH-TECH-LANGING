import {
  ArrowRight,
  ArrowLeft,
  ArrowRightCircle,
} from "lucide-react";

const projects = [
  {
    title: "NovaBank Platform",
    category: "FINTECH",
    year: "2026",
    description:
      "Infraestructura financiera escalable con dashboards analíticos y arquitectura cloud-native.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Elysium Commerce",
    category: "E-COMMERCE",
    year: "2026",
    description:
      "Experiencia retail premium optimizada para conversión y procesamiento global de pagos.",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "CloudSphere API",
    category: "CLOUD",
    year: "2026",
    description:
      "Microservicios distribuidos con despliegue serverless y disponibilidad extrema.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
  },
];

const ProjectCard = ({
  title,
  category,
  year,
  image,
  description,
}) => {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-[40px]
        bg-slate-100
        shadow-sm
        hover:shadow-2xl
        transition-all
        duration-500
      "
    >
      {/* IMAGE */}
      <img
        src={image}
        alt={title}
        className="
          h-[500px]
          w-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-110
        "
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {/* TITLE */}
      <div className="absolute bottom-8 left-8 z-10">
        <h3 className="text-white text-3xl font-black tracking-tight">
          {title}
        </h3>
      </div>

      {/* FLOATING NOTE */}
      <div
        className="
          absolute
          inset-x-5
          bottom-5
          translate-y-[120%]
          opacity-0
          group-hover:translate-y-0
          group-hover:opacity-100
          transition-all
          duration-500
          z-20
        "
      >
        <div
          className="
            rounded-[30px]
            bg-white/15
            backdrop-blur-xl
            border
            border-white/20
            p-6
            shadow-2xl
          "
        >
          {/* META */}
          <p
            className="
              text-[11px]
              font-black
              tracking-[0.3em]
              uppercase
              text-blue-200
              mb-3
            "
          >
            {category} • {year}
          </p>

          {/* TITLE */}
          <h3 className="text-2xl font-black text-white mb-3">
            {title}
          </h3>

          {/* DESC */}
          <p className="text-sm leading-relaxed text-white/80">
            {description}
          </p>

          {/* BUTTON */}
          <button
            className="
              mt-5
              flex
              items-center
              gap-2
              text-sm
              font-bold
              text-white
              transition-all
              hover:gap-4
            "
          >
            Explorar Caso
            <ArrowRightCircle size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Portfolio() {
  return (
    <section
      className="
        relative
        py-28
        overflow-hidden
      "
    >
      {/* BG */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex items-end justify-between mb-20">

          <div>
            <p
              className="
                text-sm
                font-black
                tracking-[0.3em]
                uppercase
                text-blue-500
                mb-4
              "
            >
              PORTAFOLIO
            </p>

            <h2
              className="
                text-5xl
                md:text-6xl
                font-black
                tracking-tight
                text-[#0F1E3D]
              "
            >
              Proyectos Destacados
            </h2>

            {/* UNDERLINE */}
            <div
              className="
                mt-6
                h-1
                w-32
                rounded-full
                bg-blue-500
                transition-all
                duration-700
                hover:w-52
              "
            />
          </div>

          {/* ARROWS */}
          <div className="hidden md:flex items-center gap-4">

            <button
              className="
                w-14
                h-14
                rounded-full
                border
                border-slate-300
                flex
                items-center
                justify-center
                text-slate-700
                hover:bg-[#0F1E3D]
                hover:text-white
                hover:border-[#0F1E3D]
                transition-all
                duration-300
              "
            >
              <ArrowLeft size={20} />
            </button>

            <button
              className="
                w-14
                h-14
                rounded-full
                border
                border-slate-300
                flex
                items-center
                justify-center
                text-slate-700
                hover:bg-[#0F1E3D]
                hover:text-white
                hover:border-[#0F1E3D]
                transition-all
                duration-300
              "
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}