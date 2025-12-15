"use client";

import { motion } from "framer-motion";
import { greatVibes } from "@/lib/fonts";

interface HeroTitleProps {
  text: string;
}

export default function HeroTitle({ text }: HeroTitleProps) {
  return (
    <motion.div
      className="relative flex flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* TEXTO PRINCIPAL */}
      <h1
        className={`
          ${greatVibes.className}
          text-[#FFD400]
          text-5xl md:text-6xl
          rotate-[-6deg]
          tracking-wide
          drop-shadow-[0_6px_10px_rgba(0,0,0,0.85)]
        `}
      >
        {text}
      </h1>

      {/* SUBTÍTULO */}
      <p className="mt-6 text-white/70 text-xs tracking-[0.35em] uppercase">
        Software Developer
      </p>

      {/* LÍNEA NOIR */}
      <div className="mt-4 w-24 h-[1px] bg-white/30" />

    
    </motion.div>
  );
}
