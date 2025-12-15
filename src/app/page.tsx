"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import HeroTitle from "@/components/ui/HeroTitle";
import HomeHero from "@/components/home/HomeHero";

export default function Intro() {
  const introRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2 });

    tl.to(introRef.current, {
      y: "-100vh",
      duration: 2,
      ease: "power4.inOut",
    }).add(() => {
      router.replace("/home");
    });
  }, [router]);

  return (
    <div className="relative overflow-hidden">
      {/* HOME REAL DETRÁS */}
      <HomeHero />

      {/* INTRO OVERLAY */}
      <div
        ref={introRef}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      >
        {/* GRAIN */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.08] bg-[url('/noise.png')]" />

        {/* VIGNETTE */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_70%,rgba(0,0,0,0.9)_100%)]" />

        <HeroTitle text="Kevin Sebastian Carrillo Varas" />
      </div>
    </div>
  );
}
