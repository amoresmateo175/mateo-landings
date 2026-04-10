"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section
      ref={ref}
      id="about"
      className="section bg-[#EAEAEA] relative overflow-hidden"
    >
      <motion.div
        style={{ y, opacity }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold">
          Why Landing Page Optimization Matters
        </h2>

        <p className="mt-4 text-gray-700">
          Many businesses waste money on ads because their landing pages don’t convert.
        </p>

        <p className="mt-4 text-gray-700">
          We turn existing pages into high-performing conversion machines using real data.
        </p>
      </motion.div>
    </section>
  );
}