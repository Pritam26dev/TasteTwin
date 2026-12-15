import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <Features />

      {/* About Section */}
      <section
        id="about"
        className="mx-6 rounded-[40px] bg-dark px-6 py-24 text-center text-white"
      >

        <p className="mb-6 text-sm font-semibold tracking-widest text-primary">
          MORE THAN MATCHING
        </p>

        <h2 className="text-4xl font-black tracking-tight md:text-6xl">
          Food brings us together.

          <span className="mt-3 block text-primary">
            Let&apos;s make it easier.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-neutral-400">
          TasteTwin is a student-first social dining
          concept that helps people discover meaningful
          connections through shared food experiences.
          Friendship, food companionship or something
          more — the choice is yours.
        </p>

        <Link
          href="/food-dna"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-bold text-dark transition hover:bg-orange-400"
        >
          Find your flavour
          <ArrowRight size={20} />
        </Link>

      </section>

      {/* Footer */}
      <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-center text-sm text-neutral-500 md:flex-row md:text-left">

        <p className="text-xl font-black tracking-tighter text-dark">
          taste<span className="text-primary">twin.</span>
        </p>

        <p>
          Independent student concept for Food for Thought 2.0.
        </p>

        <p>© 2026 TasteTwin</p>

      </footer>

    </main>
  );
}