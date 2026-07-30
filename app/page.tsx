import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-cream-50 min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background gradient blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-[600px] h-[600px] rounded-full bg-sage-100/60 blur-3xl" />
          <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-cream-300/40 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-sage-50 blur-2xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20 grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="animate-fade-up">
            <p
              className="text-sage-500 text-sm tracking-[0.3em] uppercase mb-4 font-body font-medium"
            >
              <span className="inline-block w-8 h-px bg-sage-400 align-middle mr-3" />
              Bienvenida al studio
            </p>
            <h1
              className="text-6xl md:text-7xl lg:text-8xl text-sage-800 leading-[0.95] mb-6"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
            >
              Movimiento
              <br />
              <em className="text-sage-500">consciente</em>
              <br />
              para tu ser
            </h1>
            <p className="font-body text-sage-600 text-lg leading-relaxed mb-10 max-w-md font-light">
              Clases de pilates mat y reformer diseñadas para conectar cuerpo, mente y espíritu. Cada movimiento, con intención.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/horarios"
                className="bg-sage-600 text-white px-8 py-3.5 rounded-full font-body font-medium hover:bg-sage-700 transition-all hover:shadow-lg hover:shadow-sage-300/40 hover:-translate-y-0.5"
              >
                Ver horarios →
              </Link>
              <a
                href="#metodo"
                className="border border-sage-300 text-sage-700 px-8 py-3.5 rounded-full font-body font-medium hover:border-sage-500 transition-all"
              >
                Conocer el método
              </a>
            </div>
          </div>

          {/* Image / visual */}
          <div className="animate-fade-up animate-delay-300 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-sage-200">
              <img
                src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80"
                alt="Pilates clase"
                className="w-full h-full object-cover"
              />
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-body text-xs text-sage-500 tracking-widest uppercase">Próxima clase</p>
                    <p className="font-display text-sage-800 text-xl mt-0.5">Mat · Principiante</p>
                  </div>
                  <div className="text-right">
                    <p className="font-body text-xs text-sage-500">Lunes</p>
                    <p className="font-body font-semibold text-sage-700">08:00 hs</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 -left-4 bg-sage-600 text-white rounded-2xl px-4 py-3 shadow-lg animate-float">
              <p className="font-body text-xs">Cupos limitados</p>
              <p className="font-display text-2xl font-semibold">8 alumnas</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ────────────────────────────────────────────── */}
      <section className="bg-sage-700 py-14">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { num: "5+", label: "Años de experiencia" },
            { num: "50+", label: "Alumnas activas" },
            { num: "6 días", label: "Clases semanales" },
            { num: "2", label: "Modalidades" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-4xl md:text-5xl" style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}>
                {s.num}
              </p>
              <p className="font-body text-sage-200 text-sm mt-1 tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CLASES ───────────────────────────────────────────── */}
      <section id="clases" className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-body text-sage-500 text-xs tracking-[0.3em] uppercase mb-3">Lo que ofrecemos</p>
          <h2
            className="text-5xl md:text-6xl text-sage-800"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
          >
            Nuestras clases
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Pilates Mat",
              desc: "Trabajo en colchoneta utilizando el peso corporal. Ideal para desarrollar fuerza, flexibilidad y conciencia postural desde la base.",
              icon: "🧘",
              nivel: "Todos los niveles",
              duracion: "60 min",
            },
            {
              title: "Reformer",
              desc: "Entrenamiento con el equipo Reformer que ofrece resistencia variable. Mayor desafío muscular y amplitud de movimiento.",
              icon: "⚡",
              nivel: "Intermedio / Avanzado",
              duracion: "60 min",
            },
            {
              title: "Clase Mixta",
              desc: "Combinación de mat y accesorios (pelota, banda, aro). Variedad de estímulos para una sesión completa y dinámica.",
              icon: "✨",
              nivel: "Todos los niveles",
              duracion: "60 min",
            },
          ].map((clase) => (
            <div
              key={clase.title}
              className="card-hover bg-white rounded-3xl p-8 border border-sage-100 group"
            >
              <div className="text-4xl mb-4">{clase.icon}</div>
              <h3
                className="text-3xl text-sage-800 mb-3"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
              >
                {clase.title}
              </h3>
              <p className="font-body text-sage-600 text-sm leading-relaxed mb-6 font-light">
                {clase.desc}
              </p>
              <div className="flex gap-3 flex-wrap">
                <span className="bg-sage-50 text-sage-600 text-xs px-3 py-1 rounded-full font-body">
                  {clase.nivel}
                </span>
                <span className="bg-cream-100 text-sage-600 text-xs px-3 py-1 rounded-full font-body">
                  {clase.duracion}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MÉTODO ───────────────────────────────────────────── */}
      <section id="metodo" className="py-24 bg-sage-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-sage-400 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-cream-300 blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-body text-sage-300 text-xs tracking-[0.3em] uppercase mb-4">Nuestra filosofía</p>
            <h2
              className="text-5xl md:text-6xl text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
            >
              El método
              <br />
              <em className="text-cream-300">Zen Pilates</em>
            </h2>
            <p className="font-body text-sage-200 leading-relaxed mb-8 font-light">
              Basado en los principios originales de Joseph Pilates: concentración, control, centralización, fluidez, precisión y respiración. Cada clase es un viaje hacia el autoconocimiento.
            </p>
            <ul className="space-y-4">
              {[
                "Grupos reducidos de máximo 8 alumnas",
                "Seguimiento personalizado del progreso",
                "Adaptación a cada cuerpo y necesidad",
                "Ambiente cálido y de contención",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-sage-200 text-sm">
                  <span className="text-cream-300 mt-0.5">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-square">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
              alt="Método pilates"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ─── HORARIOS PREVIEW ─────────────────────────────────── */}
      <section id="horarios" className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-body text-sage-500 text-xs tracking-[0.3em] uppercase mb-3">Semana a semana</p>
          <h2
            className="text-5xl md:text-6xl text-sage-800 mb-4"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
          >
            Horarios
          </h2>
          <p className="font-body text-sage-600 font-light">
            Mirá los horarios disponibles e inscribite en el que mejor se adapte a tu rutina.
          </p>
        </div>

        {/* Preview table */}
        <div className="bg-white rounded-3xl border border-sage-100 overflow-hidden shadow-sm mb-10">
          <div className="overflow-x-auto">
            <table className="w-full font-body text-sm">
              <thead className="bg-sage-50">
                <tr>
                  {["Día", "Horario", "Modalidad", "Nivel", "Cupos"].map((h) => (
                    <th key={h} className="text-left px-6 py-4 text-sage-600 font-medium text-xs tracking-wide uppercase">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-50">
                {[
                  ["Lunes", "08:00 – 09:00", "Mat", "Principiante", "8"],
                  ["Lunes", "10:00 – 11:00", "Reformer", "Intermedio", "6"],
                  ["Miércoles", "18:00 – 19:00", "Mat", "Principiante", "8"],
                  ["Viernes", "09:00 – 10:00", "Mat", "Todos", "8"],
                  ["Sábado", "10:00 – 11:00", "Reformer", "Todos", "6"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-cream-50 transition-colors">
                    {row.map((cell, j) => (
                      <td key={j} className="px-6 py-4 text-sage-700">
                        {j === 2 ? (
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            cell === "Reformer" ? "bg-sage-100 text-sage-700" : "bg-cream-100 text-sage-600"
                          }`}>
                            {cell}
                          </span>
                        ) : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/horarios"
            className="inline-block bg-sage-600 text-white px-10 py-4 rounded-full font-body font-medium hover:bg-sage-700 transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Inscribirme a un horario →
          </Link>
        </div>
      </section>

      {/* ─── TESTIMONIOS ──────────────────────────────────────── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="font-body text-sage-500 text-xs tracking-[0.3em] uppercase mb-3">Lo que dicen ellas</p>
            <h2
              className="text-5xl text-sage-800"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
            >
              Testimonios
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "Empecé sin saber nada de pilates y hoy siento un cambio enorme en mi postura y energía. El grupo es hermoso.",
                name: "Valentina R.",
                since: "Alumna desde 2022",
              },
              {
                text: "La profesora tiene una paciencia y conocimiento únicos. Cada clase aprendo algo nuevo sobre mi cuerpo.",
                name: "Sofía M.",
                since: "Alumna desde 2023",
              },
              {
                text: "Los grupos pequeños hacen toda la diferencia. Te sentís contenida y el progreso es notorio desde la primera semana.",
                name: "Laura G.",
                since: "Alumna desde 2021",
              },
            ].map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-sage-50">
                <p className="font-body text-sage-600 text-sm leading-relaxed italic mb-4 font-light">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-body font-medium text-sage-800 text-sm">{t.name}</p>
                  <p className="font-body text-sage-400 text-xs">{t.since}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACTO ─────────────────────────────────────────── */}
      <section id="contacto" className="py-24 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-body text-sage-500 text-xs tracking-[0.3em] uppercase mb-4">Estamos para vos</p>
            <h2
              className="text-5xl md:text-6xl text-sage-800 mb-6 leading-tight"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
            >
              Comenzá tu
              <br />
              <em className="text-sage-500">transformación</em>
            </h2>
            <p className="font-body text-sage-600 font-light leading-relaxed mb-8">
              ¿Tenés dudas? ¿Querés saber qué clase es la indicada para vos? Escribinos por WhatsApp o a nuestro correo y con gusto te orientamos.
            </p>
            <div className="space-y-4">
              {[
                { icon: "📍", text: "Buenos Aires, Argentina" },
                { icon: "📱", text: "+54 9 11 1234-5678" },
                { icon: "✉️", text: "hola@zenPilates.com" },
                { icon: "⏰", text: "Lunes a Sábado · 8 a 19 hs" },
              ].map((c) => (
                <div key={c.text} className="flex items-center gap-3 font-body text-sage-700 text-sm">
                  <span className="text-xl">{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <div className="bg-sage-700 rounded-3xl p-10 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-sage-400 blur-3xl" />
            </div>
            <div className="relative">
              <p className="font-body text-sage-300 text-xs tracking-widest uppercase mb-4">¿Lista para empezar?</p>
              <h3
                className="text-4xl text-white mb-4"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
              >
                Primera clase
                <br />
                <em className="text-cream-300">de prueba gratis</em>
              </h3>
              <p className="font-body text-sage-200 text-sm mb-8 font-light">
                Vení a conocernos sin compromiso. Traé ropa cómoda y muchas ganas.
              </p>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5491112345678"}?text=${encodeURIComponent("¡Hola! Quiero reservar mi primera clase de prueba gratis 🌿")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-sage-700 px-8 py-3.5 rounded-full font-body font-medium hover:bg-cream-100 transition-colors"
              >
                Reservar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="bg-sage-800 py-10 text-center">
        <p
          className="text-white text-2xl mb-1"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
        >
          Zen Pilates Studio
        </p>
        <p className="font-body text-sage-400 text-xs tracking-wide">
          © {new Date().getFullYear()} · Todos los derechos reservados
        </p>
        <p className="text-center text-xs text-sage-400 mt-8">
          Desarrollado por{" "}
        <a
          href="https://velocitstudio.com"
         target="_blank"
          className="hover:text-sage-600 underline"
        >
          Velocit Studio
        </a>
        </p>
      </footer>
    </main>
  );
}
