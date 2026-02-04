import Image from "next/image";
import { greatVibes } from "@/lib/fonts";

export default function HomeHero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* =========================
          FONDO DIVIDIDO (CIELO / AMARILLO)
         ========================= */}
      <div className="absolute inset-0 z-0">
        {/* MITAD IZQUIERDA: CIELO */}
        <div className="absolute inset-y-0 left-0 w-[68%]">
          <div className="absolute inset-0 bg-[url('/images/hero/sky_background.png')] bg-cover bg-center" />
          {/* velo suave */}
          <div className="absolute inset-0 bg-white/10" />
        </div>

        {/* MITAD DERECHA: AMARILLO */}
        <div className="absolute inset-y-0 right-0 w-[32%] bg-[#FFC82F]" />

        {/* SEPARADOR VERTICAL */}
        <div className="absolute inset-y-0 left-[68%] w-[2px] bg-black/60" />
      </div>

      {/* TEXTURA / SUCIEDAD */}
      <div className="absolute inset-0 z-[5] pointer-events-none opacity-[0.12] bg-[url('/textures/noise.png')]" />

      {/* =========================
          TORRES (NO CAMBIAR DIMENSIONES)
         ========================= */}

      {/* TORRE LEJANA */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none">
        <Image
          src="/images/hero/torre_pequeña.png"
          alt=""
          aria-hidden="true"
          width={260}
          height={260}
          className="w-[220px] opacity-90 brightness-75 contrast-125"
          priority
        />
      </div>

      {/* TORRE CERCANA (izquierda) */}
      <div className="absolute bottom-0 left-0 z-40 pointer-events-none select-none">
        <Image
          src="/images/hero/torre_grande.png"
          alt=""
          aria-hidden="true"
          width={900}
          height={900}
          className="w-[520px] brightness-75 contrast-125"
          priority
        />
      </div>

      {/* =========================
          CONTENIDO (alineado a 68/32)
         ========================= */}
      <div className="relative z-30 pt-24">
        <div className="min-h-[calc(100vh-96px)] grid grid-cols-[68%_32%]">
          {/* COLUMNA IZQUIERDA (CIELO) */}
          <div className="flex items-center">
            <div className="w-full px-8">
              {/* Empuje para no chocar con la torre grande */}
              <div className="pl-[150px] text-center">
                {/* TITULO COMO EN TU REFERENCIA */}
                <h1
                  className={`${greatVibes.className}
                    whitespace-nowrap
                    text-[clamp(56px,6vw,92px)]
                    leading-[0.9]
                    drop-shadow-[0_3px_6px_rgba(0,0,0,0.15)]
                  `}
                >
                  <span className="text-black mr-3">Software</span>
                  <span className="text-red-600">Developer</span>
                </h1>
                  {/* DESCRIPCIÓN */}
                  <p className="mt-9 text-black/100 text-sm leading-relaxed max-w-[550px] mx-auto">
                    ¡Hola! Me encanta crear soluciones optimizadas usando la mejor tecnología,
                    cuidando el rendimiento y los detalles. Busco que cada proyecto no solo funcione
                    increíble, sino que también transmita arte y belleza en todo lo que hago.
                  </p>

                {/* BOTON */}
                <button className="mt-6 inline-flex items-center justify-center rounded-md bg-black px-8 py-3 text-[#FFC82F] text-xs tracking-[0.25em] uppercase hover:bg-black/90 transition">
                  Brochure
                </button>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA (AMARILLO) */}
          <div className="flex items-center justify-center px-6">
            <div className="flex flex-col items-center text-center">
              <Image
                src="/images/hero/profile.png"
                alt="Perfil"
                width={360}
                height={360}
                className="w-[280px] h-auto select-none"
                priority
              />

              <p className="mt-3 text-black text-xs tracking-[0.15em] uppercase">
                kevin sebastian carrillo varas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* LÍNEA INFERIOR */}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-black/60" />
    </section>
  );
}
