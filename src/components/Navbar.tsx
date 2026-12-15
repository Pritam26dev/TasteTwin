"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "How it works", href: "/#how-it-works" },
    { name: "About", href: "/#about" },
  ];

  return (
    <header className="relative z-50">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="text-3xl font-black tracking-tighter"
        >
          taste<span className="text-primary">twin.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition hover:text-primary"
            >
              {link.name}
            </Link>
          ))}

        </div>

        {/* Desktop CTA */}
        <Link
          href="/food-dna"
          className="hidden items-center gap-2 rounded-full bg-dark px-5 py-3 text-sm font-semibold text-white transition hover:bg-cocoa md:flex"
        >
          Get started
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-dark text-white md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-4 left-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-xl md:hidden"
          >

            <div className="flex flex-col gap-2">

              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-4 py-4 text-lg font-semibold transition hover:bg-cream hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}

            </div>

            <div className="my-4 h-px bg-neutral-100" />

            <Link
              href="/food-dna"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-bold text-dark"
            >
              Get started
              <ArrowUpRight size={18} />
            </Link>

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}