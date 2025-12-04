"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { COMPARISON_POINTS, COMPANY_NAME } from "@/lib/constants";

export default function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="py-24 relative bg-linear-to-b from-gray-900/60 via-zinc-900/70 to-zinc-900/50"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
            The Difference
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            The {COMPANY_NAME} <span className="text-accent">Advantage</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See what sets us apart from the competition
          </p>
        </motion.div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* With Us - Success */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-emerald-500/5 backdrop-blur-xl rounded-2xl p-8 border border-emerald-500/20 relative overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.1)]"
          >
            {/* Glass reflection */}
            <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-emerald-500/30 to-transparent" />

            <h3 className="text-2xl font-bold mb-6 text-emerald-400 relative z-10">
              With {COMPANY_NAME}
            </h3>
            <ul className="space-y-4 relative z-10">
              {COMPARISON_POINTS.with.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <motion.div
                    className="shrink-0 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center mt-0.5"
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-300">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Without Us - Error */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-rose-500/5 backdrop-blur-xl rounded-2xl p-8 border border-rose-500/20 relative overflow-hidden shadow-[0_0_40px_rgba(244,63,94,0.1)]"
          >
            {/* Glass reflection */}
            <div className="absolute inset-0 bg-linear-to-br from-rose-500/10 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-rose-500/30 to-transparent" />

            <h3 className="text-2xl font-bold mb-6 text-rose-400 relative z-10">
              Without {COMPANY_NAME}
            </h3>
            <ul className="space-y-4 relative z-10">
              {COMPARISON_POINTS.without.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <motion.div
                    className="shrink-0 w-6 h-6 rounded-full bg-rose-500 flex items-center justify-center mt-0.5"
                    initial={{ opacity: 0, rotate: -45 }}
                    whileInView={{ opacity: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <X className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-300">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
