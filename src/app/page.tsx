"use client";

import { Hero } from "@/components/sections/Hero";
import { Countdown } from "@/components/sections/Countdown";
import { OurStory } from "@/components/sections/OurStory";
import { Gallery } from "@/components/sections/Gallery";
import { Schedule } from "@/components/sections/Schedule";
import { Location } from "@/components/sections/Location";
import { DressCode } from "@/components/sections/DressCode";
import { Gifts } from "@/components/sections/Gifts";
import { Rsvp } from "@/components/sections/Rsvp";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#fcfaf7]">
      <Hero />
      <Countdown />
      <OurStory />
      <Gallery />
      <Schedule />
      <Location />
      <DressCode />
      <Gifts />
      <Rsvp />
      <Faq />
      <Footer />
    </main>
  );
}