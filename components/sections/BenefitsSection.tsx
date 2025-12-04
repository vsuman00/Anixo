"use client";

import { motion } from "framer-motion";
import { BENEFITS } from "@/lib/constants";
import Card from "@/components/ui/Card";

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="py-24 relative bg-linear-to-b from-blue-950/50 via-slate-900/80 to-slate-900/60"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[100px]" />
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
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Benefits of Working <span className="text-accent">With Us</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Experience the difference that expertise and dedication make
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full text-center group">
                {/* Emoji Icon */}
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-6 text-3xl group-hover:bg-accent group-hover:border-accent transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  {benefit.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-bold mb-2 text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
