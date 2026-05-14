import {
  Monitor,
  ShoppingBag,
  Cloud,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    icon: <Monitor size={34} />,
    title: "Diseño Web Personalizado",
    description:
      "Interfaces de usuario diseñadas con precisión enfocadas en conversión y UX fluida.",
    features: [
      "Diseño de Sistema Adaptativo",
      "Prototipado Interactivo",
    ],
  },
  {
    icon: <ShoppingBag size={34} />,
    title: "Soluciones E-commerce",
    description:
      "Plataformas retail escalables que se integran profundamente con tus operaciones y logística.",
    features: [
      "Pasarelas de Pagos Globales",
      "Análisis en Tiempo Real",
    ],
  },
  {
    icon: <Cloud size={34} />,
    title: "Arquitectura Cloud",
    description:
      "Arquitecturas modernas serverless y microservicios para máxima escalabilidad.",
    features: [
      "Desarrollo API-First",
      "Sistemas de Alta Disponibilidad",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28 bg-[#f8fafc] dark:bg-[#0b1120] overflow-hidden"
    >
      {/* Fondo puntos */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-[#0f172a] dark:text-white">
            Nuestros Servicios
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-6 rounded-full" />

          <p className="mt-8 text-xl leading-relaxed text-slate-600 dark:text-slate-300">
            Arquitecturamos soluciones digitales que resuelven complejos
            desafíos empresariales mediante ingeniería superior.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                group
                relative
                p-10
                rounded-3xl
                bg-white/80
                dark:bg-white/5
                backdrop-blur-sm
                border border-slate-200/60 dark:border-white/10
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-500
              "
            >
              {/* Glow hover */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/5 to-cyan-400/5" />

              {/* Icon */}
              <div className="relative mb-8">
                <div
                  className="
                    w-16 h-16
                    rounded-2xl
                    flex items-center justify-center
                    bg-blue-50
                    dark:bg-blue-500/10
                    text-blue-600
                    dark:text-blue-400
                  "
                >
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
                  {service.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-lg">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-4">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-slate-700 dark:text-slate-300"
                    >
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-500/20">
                        <CheckCircle
                          size={15}
                          className="text-blue-600 dark:text-blue-400"
                        />
                      </div>

                      <span className="text-[17px]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

