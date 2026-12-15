"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Fingerprint,
  Utensils,
  HeartHandshake,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2">

      {/* Left Section */}
      <div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700"
        >
          <Sparkles size={15} />
          Your taste. Your people.
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl leading-[0.95] font-black tracking-tighter sm:text-7xl xl:text-8xl"
        >
          Good food.

          <span className="mt-2 block text-primary">
            Better company.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-lg text-lg leading-relaxed text-neutral-600"
        >
          Somewhere on your campus, someone shares your
          food obsession. Discover your Food DNA, find
          your TasteTwin and turn shared cravings into
          real connections.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10"
        >
          <Link
            href="/food-dna"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-5 font-bold text-dark transition hover:scale-105 hover:bg-orange-400"
          >
            Discover my Food DNA
            <ArrowRight size={20} />
          </Link>
        </motion.div>

        <p className="mt-5 text-sm text-neutral-500">
          No awkward swiping. Just shared tastes.
        </p>

      </div>

      {/* Right Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative flex min-h-[450px] flex-col justify-between overflow-hidden rounded-[40px] bg-dark p-8 text-white sm:p-10"
      >

        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative">

          <div className="flex items-center justify-between gap-4">

            <p className="text-xs font-semibold tracking-[0.2em] text-primary">
              THE TASTE EXPERIENCE
            </p>

            <Sparkles className="text-primary" size={24} />

          </div>

          <h2 className="mt-10 text-4xl font-black tracking-tight sm:text-5xl">
            You are what
            <br />
            you crave.
          </h2>

          <p className="mt-4 max-w-xs leading-relaxed text-neutral-400">
            Every food preference tells a little story
            about you. Find someone who shares yours.
          </p>

        </div>

        {/* Experience Preview */}
        <div className="relative mt-10 space-y-3">

          <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">

            <div className="rounded-xl bg-primary p-3 text-dark">
              <Fingerprint size={24} />
            </div>

            <div>
              <p className="font-semibold">Your Food DNA</p>
              <p className="text-sm text-neutral-400">
                Discover your food personality
              </p>
            </div>

          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">

            <div className="rounded-xl bg-orange-200 p-3 text-dark">
              <HeartHandshake size={24} />
            </div>

            <div>
              <p className="font-semibold">Your TasteTwin</p>
              <p className="text-sm text-neutral-400">
                Someone on your wavelength
              </p>
            </div>

          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">

            <div className="rounded-xl bg-cream p-3 text-dark">
              <Utensils size={24} />
            </div>

            <div>
              <p className="font-semibold">Your Twin Table</p>
              <p className="text-sm text-neutral-400">
                Two tastes. One experience.
              </p>
            </div>

          </div>

        </div>

      </motion.div>

    </section>
  );
}