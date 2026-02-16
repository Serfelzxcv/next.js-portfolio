"use client";

import Image from "next/image";
import { greatVibes } from "@/lib/fonts";
import { useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

let __devMountCount = 0;

const birds = [
  // ✅ un poco más abajo (18% - 34%), más cantidad y algunas más grandes (s)
  { top: "18%", duration: "28s", delay: "0s",  s: 0.44 },
  { top: "21%", duration: "34s", delay: "5s",  s: 0.42 },
  { top: "24%", duration: "30s", delay: "10s", s: 0.40 },
  { top: "27%", duration: "36s", delay: "15s", s: 0.43 },
  { top: "30%", duration: "32s", delay: "20s", s: 0.39 },
  { top: "33%", duration: "38s", delay: "25s", s: 0.41 },

  { top: "20%", duration: "40s", delay: "30s", s: 0.37 },
  { top: "26%", duration: "33s", delay: "36s", s: 0.40 },
  { top: "32%", duration: "37s", delay: "42s", s: 0.38 },

  // 🟡 algunas un poquito más grandes (sin pasarnos)
  { top: "22%", duration: "35s", delay: "48s", s: 0.52 },
  { top: "28%", duration: "31s", delay: "54s", s: 0.56 },
  { top: "34%", duration: "39s", delay: "60s", s: 0.50 },
  { top: "19%", duration: "41s", delay: "66s", s: 0.54 },
];

export default function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);

  const softwareRef = useRef<HTMLSpanElement | null>(null);
  const developerRef = useRef<HTMLSpanElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const cardMediaRef = useRef<HTMLDivElement | null>(null);
  const cardTextRef = useRef<HTMLParagraphElement | null>(null);
  const cardTagsRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      // Evitar doble animación en DEV por Strict Mode
      if (process.env.NODE_ENV === "development") {
        __devMountCount += 1;
        if (__devMountCount === 1) return;
      }

      const software = softwareRef.current;
      const developer = developerRef.current;
      if (!software || !developer) return;

      gsap.set([software, developer], { willChange: "clip-path" });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(software, { clipPath: "inset(-30% 0% -30% 0)", duration: 1.05 }, 0.15)
        .to(developer, { clipPath: "inset(-30% 0% -30% 0)", duration: 1.1 }, 0.42)
        .fromTo(
          buttonRef.current,
          { y: 10, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9 },
          0.9
        )
        .fromTo(cardRef.current, { y: 18 }, { y: 0, opacity: 1, duration: 1.0 }, 0.65)
        .fromTo(
          cardMediaRef.current,
          { y: 10, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9 },
          0.9
        )
        .fromTo(cardTextRef.current, { y: 10 }, { y: 0, opacity: 1, duration: 0.9 }, 1.1)
        .fromTo(cardTagsRef.current, { y: 8 }, { y: 0, opacity: 1, duration: 0.8 }, 1.25)
        .add(() => {
          gsap.set([software, developer], { clearProps: "clipPath,willChange" });
        });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="relative min-h-screen overflow-hidden"
      style={{ ["--split" as any]: "68%" } as CSSProperties}
    >
      {/* Fondo dividido */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-y-0 left-0 w-[var(--split)]">
          <div className="absolute inset-0 bg-[url('/images/hero/sky_background.png')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.10)_0%,rgba(0,0,0,0)_55%)]" />
        </div>

        <div className="absolute inset-y-0 right-0 left-[var(--split)] bg-black" />

        <div className="absolute inset-y-0 left-[var(--split)] w-[1px] bg-white/12" />
        <div className="absolute inset-y-0 left-[calc(var(--split)+1px)] w-[12px] bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      <div className="absolute inset-0 z-[5] pointer-events-none opacity-[0.10] bg-[url('/textures/noise.png')]" />
      <div className="absolute inset-0 z-[6] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_55%,rgba(0,0,0,0.30)_100%)]" />

      {/* Torres */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none">
        <Image
          src="/images/hero/torre_pequeña.png"
          alt=""
          aria-hidden="true"
          width={260}
          height={260}
          className="w-[220px] opacity-85 brightness-60 contrast-125 drop-shadow-[0_20px_55px_rgba(0,0,0,0.45)]"
          priority
        />
      </div>

      <div className="absolute bottom-0 left-0 z-40 pointer-events-none select-none">
        <Image
          src="/images/hero/torre_grande.png"
          alt=""
          aria-hidden="true"
          width={900}
          height={900}
          className="w-[520px] brightness-60 contrast-125 drop-shadow-[0_26px_70px_rgba(0,0,0,0.55)]"
          priority
        />
      </div>

      {/* ✅ Aves: ahora ocupan TODO el alto para que el % (top) realmente baje.
          Siguen desapareciendo en la división porque el contenedor tiene w=split + overflow-hidden */}
      <div className="hero-birds-layer absolute inset-y-0 left-0 w-[var(--split)] z-[15] overflow-hidden pointer-events-none">
        {birds.map((b, idx) => (
          <div
            key={idx}
            className="hero-bird-wrap"
            style={
              {
                ["--top" as any]: b.top,
                ["--duration" as any]: b.duration,
                ["--delay" as any]: b.delay,
                ["--s" as any]: b.s,
              } as CSSProperties
            }
          >
            {/* un pelín más visibles en noche sin “blanquearlas” */}
            <div className="hero-bird-sprite opacity-95 contrast-150 drop-shadow-[0_2px_6px_rgba(255,255,255,0.08)]" />
          </div>
        ))}
      </div>

      {/* Contenido */}
      <div className="relative z-30 pt-24">
        <div className="min-h-[calc(100vh-96px)] grid grid-cols-[68%_32%]">
          {/* Izquierda */}
          <div className="flex items-center">
            <div className="w-full px-8">
              <div className="flex justify-center pl-[150px] max-xl:pl-[110px] max-lg:pl-[60px] max-md:pl-0">
                <div className="text-center w-full max-w-[980px] px-6">
                  <h1
                    className={`${greatVibes.className}
                      whitespace-nowrap
                      text-[clamp(44px,5.2vw,88px)]
                      leading-[0.92]
                      drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]
                    `}
                  >
                    <span
                      ref={softwareRef}
                      className="text-white/92 mr-3 inline-block"
                      style={{ overflow: "visible", clipPath: "inset(-30% 100% -30% 0)" }}
                    >
                      Software
                    </span>

                    <span
                      ref={developerRef}
                      className="text-[#FFC82F] inline-block"
                      style={{ overflow: "visible", clipPath: "inset(-30% 100% -30% 0)" }}
                    >
                      Developer
                    </span>
                  </h1>

                  <div className="mt-5 mx-auto h-[1px] w-28 bg-white/18" />

                  <button
                    ref={buttonRef}
                    className="
                      mt-7
                      inline-flex items-center justify-center
                      rounded-md
                      bg-black/55
                      px-10 py-3
                      text-white/90
                      text-xs
                      tracking-[0.28em]
                      uppercase
                      border border-white/15
                      shadow-[0_18px_45px_rgba(0,0,0,0.45)]
                      hover:bg-black/65 hover:border-white/25
                      hover:translate-y-[-1px]
                      active:translate-y-[0px]
                      transition
                    "
                    style={{ opacity: 0 }}
                  >
                    curriculum vitae
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Derecha */}
          <div className="flex items-center justify-center px-8">
            <div className="w-full max-w-[380px] text-center">
              <div
                ref={cardRef}
                className="rounded-3xl bg-white/5 ring-1 ring-white/10 shadow-[0_22px_60px_rgba(0,0,0,0.55)] px-10 py-12"
                style={{ opacity: 0 }}
              >
                <div
                  ref={cardMediaRef}
                  className="mx-auto w-fit rounded-2xl bg-white/5 ring-1 ring-white/10 p-4"
                  style={{ opacity: 0 }}
                >
                  <Image
                    src="/images/hero/profile.png"
                    alt="Perfil"
                    width={360}
                    height={360}
                    className="w-[260px] h-auto select-none drop-shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
                    priority
                  />
                </div>

                <p className="mt-6 text-white text-xs tracking-[0.18em] uppercase font-bold">
                  Kevin Sebastian Carrillo Varas
                </p>

                <div className="mt-4 mx-auto h-[1px] w-20 bg-white/14" />

                <p
                  ref={cardTextRef}
                  className="mt-5 text-white/75 text-sm leading-relaxed"
                  style={{ opacity: 0 }}
                >
                  Portafolio inspirado en revistas de arte y paisajes de mi ciudad natal,{" "}
                  <span className="text-white/92 font-semibold">Arequipa</span>. Aplico mis conocimientos de{" "}
                  <span className="text-white/92 font-semibold">UX/UI</span>, diseño gráfico y arte digital
                  para crear experiencias que no solo funcionan, sino que también transmiten{" "}
                  <span className="text-white/92 font-semibold">belleza</span> en cada detalle.
                </p>

                <div
                  ref={cardTagsRef}
                  className="mt-6 flex flex-wrap justify-center gap-2"
                  style={{ opacity: 0 }}
                >
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-white/80">
                    UX/UI
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-white/80">
                    Graphic Design
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-white/80">
                    Digital Art
                  </span>
                </div>
              </div>

              <div className="mt-6 text-[10px] tracking-[0.28em] uppercase text-white/40">
                crafted with care
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-black/70" />
    </section>
  );
}
