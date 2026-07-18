"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  return (
    <section className="relative bg-champagne/40 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={wedding.gallery.eyebrow}
          title={wedding.gallery.title}
          text={wedding.gallery.text}
        />

        <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {wedding.gallery.photos.map((photo, index) => (
            <Reveal key={photo.id} delay={(index % 3) * 0.08}>
              <button
  type="button"
  onClick={() => setActivePhoto(photo.id)}
  className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl border border-[var(--color-or)]/20 bg-black shadow-sm transition-shadow hover:shadow-lg"
  aria-label={`Agrandir la photo : ${photo.caption}`}
>
  <img
    src={photo.src}
    alt={photo.caption}
    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
  />

  <span className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/10" />

  <span className="absolute bottom-4 left-0 right-0 px-4 text-center font-serif-romantic text-base italic text-white">
    {photo.caption}
  </span>
</button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-encre/80 px-6 backdrop-blur-sm"
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex aspect-[3/4] w-full max-w-sm flex-col items-center justify-center gap-4 rounded-2xl border border-[var(--color-or)]/30 bg-gradient-to-br from-beige via-champagne to-rose-poudre/40 p-8"
            >
              {(() => {
  const photo = wedding.gallery.photos.find(
    (p) => p.id === activePhoto
  );

  return (
    <>
      <img
        src={photo?.src}
        alt={photo?.caption}
        className="h-full w-full rounded-2xl object-cover"
      />

      <p className="absolute bottom-6 text-center font-serif-romantic text-2xl italic text-white">
        {photo?.caption}
      </p>
    </>
  );
})()}
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Fermer"
                className="absolute -top-4 -right-4 flex h-10 w-10 items-center justify-center rounded-full bg-ivoire text-encre shadow-md transition-transform hover:scale-105"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
