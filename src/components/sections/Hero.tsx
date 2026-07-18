"use client";

import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { wedding } from "@/data/wedding";
import { WaxBackdrop, WaxDivider } from "@/components/ui/WaxPattern";

const easeOut = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: easeOut },
  },
};

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-cover bg-center px-6"
      style={{
  backgroundImage: `url(${wedding.coverImage})`,
}}
    >

      {/* Voile pour garder la lisibilité */}
      <div className="pointer-events-none absolute inset-0 bg-black/35" />


      {/* Effets visuels mariage */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-champagne)_0%,_transparent_55%)] opacity-50" />

        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-rose-poudre/30 blur-3xl" />

        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-vert-sauge/25 blur-3xl" />

        <WaxBackdrop className="opacity-[0.08]" />

      </div>


      {/* Contenu principal */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex max-w-3xl flex-col items-center text-center"
      >

        <motion.span 
          variants={item} 
          className="eyebrow text-white"
        >
          {wedding.hero.eyebrow}
        </motion.span>


        <motion.div variants={item} className="mt-6">
          <WaxDivider />
        </motion.div>


        <motion.h1
          variants={item}
          className="mt-8 font-display text-5xl leading-[1.05] tracking-tight text-white sm:text-7xl md:text-8xl"
        >

          <span className="block">
            {wedding.couple.bride.firstName}
          </span>


          <span className="text-gradient-or block font-serif-romantic italic text-4xl leading-none sm:text-5xl md:text-6xl">
            &amp;
          </span>


          <span className="block">
            {wedding.couple.groom.firstName}
          </span>

        </motion.h1>



        <motion.p
          variants={item}
          className="mt-8 max-w-md font-serif-romantic text-xl italic text-white sm:text-2xl"
        >
          {wedding.hero.invitationLine}
        </motion.p>



        <motion.div variants={item} className="mt-10">
          <WaxDivider />
        </motion.div>



        <motion.div
          variants={item}
          className="glass-panel mt-10 flex flex-col items-center gap-2 rounded-full px-8 py-4 sm:flex-row sm:gap-5 sm:px-10"
        >

          <span className="font-sans text-xs uppercase tracking-[0.25em] text-white">
            {wedding.event.dayLabel} {wedding.event.displayDate}
          </span>


          <span className="hidden h-1 w-1 rounded-full bg-[var(--color-or)] sm:block" />


          <span className="font-sans text-xs uppercase tracking-[0.25em] text-white">
            {wedding.event.city}, {wedding.event.country}
          </span>


        </motion.div>


      </motion.div>



      {/* Indice de défilement */}
      <motion.a
        href="#notre-histoire"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="group absolute bottom-8 z-10 flex flex-col items-center gap-2"
        aria-label={wedding.hero.scrollHint}
      >

        <span className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-white/80 transition-colors group-hover:text-white">
          {wedding.hero.scrollHint}
        </span>


        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-[var(--color-or)]"
        >
          <ChevronDown size={18} strokeWidth={1.5} />
        </motion.span>


      </motion.a>


    </section>
  );
}