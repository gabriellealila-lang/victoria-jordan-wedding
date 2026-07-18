"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { HeartHandshake, Loader2 } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface RsvpFormValues {
  fullName: string;
  phone: string;
  attending: "oui" | "non";
  guestCount: string;
  message: string;
}

const inputClasses =
  "w-full rounded-lg border border-[var(--color-or)]/25 bg-ivoire/70 px-4 py-3 font-sans text-sm text-encre placeholder:text-encre-douce/50 outline-none transition-colors focus:border-[var(--color-or)] focus:ring-2 focus:ring-[var(--color-or)]/20";

const labelClasses = "font-sans text-xs uppercase tracking-[0.2em] text-encre-douce";

export function Rsvp() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RsvpFormValues>({
    defaultValues: { attending: "oui" },
  });

  const attending = watch("attending");

  async function onSubmit() {
    // Ici, brancher un envoi réel (API route, service tiers…).
    // Simulation d'un appel réseau pour la démonstration.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSubmitted(true);
  }

  return (
    <section id="rsvp" className="relative bg-ivoire py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-6">
        <SectionHeading
          eyebrow={wedding.rsvp.eyebrow}
          title={wedding.rsvp.title}
          text={wedding.rsvp.text}
        />

        <Reveal delay={0.1} className="mt-14">
          <div className="glass-panel rounded-2xl p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-4 py-6 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-or)]/40 text-[var(--color-or-fonce)]">
                    <HeartHandshake size={24} strokeWidth={1.4} />
                  </span>
                  <h3 className="font-display text-2xl text-encre">Merci infiniment !</h3>
                  <p className="max-w-sm text-sm leading-relaxed text-encre-douce">
                    Votre réponse a bien été enregistrée. Nous avons hâte de célébrer ce jour
                    avec vous.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-5"
                  noValidate
                >
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="fullName" className={labelClasses}>
                      Nom complet
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Votre nom et prénom"
                      className={inputClasses}
                      aria-invalid={!!errors.fullName}
                      {...register("fullName", { required: "Ce champ est requis" })}
                    />
                    {errors.fullName && (
                      <span className="text-xs text-rose-poudre-deep">
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className={labelClasses}>
                      Téléphone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+243 000 000 000"
                      className={inputClasses}
                      aria-invalid={!!errors.phone}
                      {...register("phone", { required: "Ce champ est requis" })}
                    />
                    {errors.phone && (
                      <span className="text-xs text-rose-poudre-deep">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>

                  <fieldset className="flex flex-col gap-2">
                    <legend className={labelClasses}>Serez-vous présent(e) ?</legend>
                    <div className="mt-1 flex gap-3">
                      {(
                        [
                          { value: "oui", label: "Oui, avec joie" },
                          { value: "non", label: "Non, avec regret" },
                        ] as const
                      ).map((option) => (
                        <label
                          key={option.value}
                          className={cn(
                            "flex flex-1 cursor-pointer items-center justify-center rounded-lg border px-4 py-3 text-center font-sans text-sm transition-colors",
                            attending === option.value
                              ? "border-[var(--color-or)] bg-[var(--color-or)]/10 text-encre"
                              : "border-[var(--color-or)]/20 text-encre-douce hover:border-[var(--color-or)]/40"
                          )}
                        >
                          <input
                            type="radio"
                            value={option.value}
                            className="sr-only"
                            {...register("attending")}
                          />
                          {option.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {attending === "oui" && (
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="guestCount" className={labelClasses}>
                        Nombre de personnes (vous inclus·e)
                      </label>
                      <input
                        id="guestCount"
                        type="number"
                        min={1}
                        max={10}
                        placeholder="1"
                        className={inputClasses}
                        {...register("guestCount")}
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className={labelClasses}>
                      Message pour les mariés (facultatif)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Un mot doux, une allergie alimentaire, une demande spéciale…"
                      className={cn(inputClasses, "resize-none")}
                      {...register("message")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[var(--color-or)] px-6 py-3.5 font-sans text-xs uppercase tracking-[0.25em] text-ivoire transition-transform hover:scale-[1.02] hover:bg-[var(--color-or-fonce)] disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Envoi en cours
                      </>
                    ) : (
                      "Confirmer ma présence"
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
