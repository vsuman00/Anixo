"use client";

import { motion } from "framer-motion";
import Accordion from "@/components/ui/Accordion";
import { FAQS } from "@/lib/constants";

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="py-24 relative bg-linear-to-b from-neutral-900/60 via-stone-900/70 to-stone-900/50"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-amber-500/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-orange-500/5 rounded-full blur-[100px]" />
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
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about working with us
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Accordion
                title={item.question}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-amber-500/10 hover:border-amber-500/30 hover:shadow-[0_0_30px_rgba(245,158,11,0.08)] transition-all duration-300"
              >
                <p className="text-gray-400 leading-relaxed">{item.answer}</p>
              </Accordion>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
