import { greatVibes } from "@/lib/fonts";

export default function HomeHero() {
  return (
    <section className="relative min-h-screen bg-[#FFD400] overflow-hidden pt-24">
      
      {/* TEXTURA / SUCIEDAD */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12] bg-[url('/noise.png')]" />

      {/* GRADIENTE NEGRO INFERIOR */}
      <div className="absolute inset-x-0 bottom-0 h-[10%] pointer-events-none bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* CONTENIDO */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        
        {/* NOMBRE */}
        <h1
          className={`
            ${greatVibes.className}
            text-black
            text-5xl md:text-6xl
            leading-tight
            drop-shadow-[0_6px_8px_rgba(0,0,0,0.5)]
          `}
        >
          Kevin Sebastian
          <br />
          Carrillo Varas
        </h1>

        {/* SUBTÍTULO */}
        <p className="mt-4 text-black/90 tracking-[0.35em] text-sm uppercase">
          Software Developer
        </p>

        {/* BOTÓN */}
        <button className="mt-10 px-10 py-3 bg-black text-[#FFD400] text-xs tracking-[0.3em] uppercase hover:bg-black/90 transition">
          View My Work
        </button>
      </div>
    </section>
  );
}
