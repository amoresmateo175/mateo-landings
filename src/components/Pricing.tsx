"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Pricing() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  const plans = [
    {
      name: "Basic",
      description: "Starter landing page",
      link: "https://shelterpro-plain.vercel.app/",
    },
    {
      name: "Pro",
      description: "Optimized for conversions",
      link: "https://shelterpro-basic-framemotion.vercel.app/",
      highlight: true,
    },
    {
      name: "Advanced",
      description: "Full growth system",
      link: "https://shelterpro-overheaddoors.vercel.app/",
    },
  ];

  return (
    <section ref={ref} id="pricing" className="section">
      
      {/* Title */}
      <motion.div
        style={{ scale }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold">
          Choose Your Growth Plan
        </h2>
        <p className="text-gray-600 mt-2">
          Better pages → better conversions → more revenue
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan, i) => (
          
          <motion.a
            key={i}
            href={plan.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: i * 0.2,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ scale: 1.05 }}
            className={`block p-6 rounded-xl border cursor-pointer transition ${
              plan.highlight
                ? "border-[var(--primary)] shadow-lg"
                : "border-gray-200 hover:border-[var(--secondary)]"
            }`}
          >
            
            {/* Plan Name */}
            <h3 className="text-xl font-bold mb-2">
              {plan.name}
            </h3>

            {/* Description */}
            <p className="text-gray-600">
              {plan.description}
            </p>

            {/* CTA */}
            <div className="mt-6">
              <span className="btn-primary w-full inline-block text-center py-2 rounded-lg">
                Select Plan
              </span>
            </div>

          </motion.a>
        ))}
      </div>
    </section>
  );
}