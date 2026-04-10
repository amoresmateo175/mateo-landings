"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, staggerContainer } from "./animations";

export default function Hero() {
  const { scrollYProgress } = useScroll();

  // Parallax background
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section className="section text-center mt-20 relative overflow-hidden">
      
      {/* Background Parallax */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 opacity-10"
      >
        <div className="w-full h-full bg-gradient-to-r from-[#6C5CE7] to-[#00A8FF]" />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="relative z-10"
      >
        <motion.h1
          variants={fadeUp}
          className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto"
        >
          Turn Your Traffic Into Customers
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-4 text-gray-600 max-w-xl mx-auto"
        >
          We design and optimize landing pages that actually convert.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-6 flex justify-center gap-4"
        >
          <button className="btn-primary px-6 py-3 rounded-lg">
            Get a Quote
          </button>

          <button className="btn-secondary px-6 py-3 rounded-lg">
            View Examples
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}