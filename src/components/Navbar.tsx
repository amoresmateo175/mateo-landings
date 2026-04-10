"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white/80 backdrop-blur fixed top-0 z-50">
      
      {/* MOBILE (flex) / DESKTOP (grid) */}
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between md:grid md:grid-cols-3">
        
        {/* LEFT (Logo) */}
        <div className="flex items-center">
          <h1 className="font-semibold text-lg tracking-tight">
            Mateo's LandingPages
          </h1>
        </div>

        {/* CENTER (Desktop only) */}
        <div className="hidden md:flex justify-center gap-8 text-sm font-medium">
          <a href="#about" className="hover:text-[var(--primary)] transition">
            About
          </a>
          <a href="#pricing" className="hover:text-[var(--primary)] transition">
            Pricing
          </a>
        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-end gap-4">
          
          {/* Desktop CTA */}
          <a
            href="#"
            className="hidden md:inline-flex btn-primary px-5 py-2 rounded-lg text-sm font-medium shadow-sm hover:scale-105 transition"
          >
            Get Started
          </a>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-2xl flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 transition"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="md:hidden border-t bg-white"
          >
            <div className="flex flex-col gap-4 p-6 text-center">
              <a href="#about">About</a>
              <a href="#pricing">Pricing</a>
              <button className="btn-primary py-3 rounded-lg">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}