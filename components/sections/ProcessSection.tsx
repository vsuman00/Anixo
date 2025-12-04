"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 relative overflow-hidden bg-linear-to-b from-slate-900/60 via-gray-900/80 to-gray-900/60"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-blue-400/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[120px]" />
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
            Our Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            How We <span className="text-accent">Work</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A proven process that delivers results every time
          </p>
        </motion.div>

        {/* Process Steps - Desktop */}
        <div className="hidden md:block relative">
          {/* Connecting Line */}
          <div className="absolute top-12 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/30 to-transparent" />

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="text-center"
              >
                {/* Number Circle */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="w-24 h-24 rounded-full bg-cyan-500/10 backdrop-blur-xl border border-cyan-500/20 text-white flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-[0_0_30px_rgba(6,182,212,0.2)] relative group hover:border-accent/30 hover:shadow-[0_0_40px_rgba(255,107,107,0.2)] transition-all duration-300"
                >
                  <span className="text-cyan-400 group-hover:text-accent transition-colors">
                    {step.number}
                  </span>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2 text-white">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process Steps - Mobile */}
        <div className="md:hidden space-y-6">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex gap-6 items-start"
            >
              {/* Number */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="w-16 h-16 shrink-0 rounded-xl bg-cyan-500/10 backdrop-blur-xl border border-cyan-500/20 text-cyan-400 flex items-center justify-center text-xl font-bold shadow-[0_0_20px_rgba(6,182,212,0.15)]"
              >
                {step.number}
              </motion.div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-bold mb-1 text-white">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
