"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { CAL_COM_USERNAME, WHATSAPP_NUMBER } from "@/lib/constants";

export default function CTASection() {
  const calUrl = `https://cal.com/${CAL_COM_USERNAME}/30min`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "I prefer to chat about website services"
  )}`;

  return (
    <section className="py-24 relative overflow-hidden bg-linear-to-b from-stone-900/50 via-accent/10 to-black/80">
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />

      {/* Animated Background with accent and blue glows */}
      <div className="absolute inset-0">
        {/* Blue glow - left */}
        <motion.div
          className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Accent glow - right */}
        <motion.div
          className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-accent/30 rounded-full blur-[100px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Center blend */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Glass card effect with accent tint */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-accent/20 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_60px_rgba(255,107,107,0.15)] relative overflow-hidden">
            {/* Glass reflection */}
            <div className="absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-blue-500/5 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent/40 to-transparent" />

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white relative z-10">
              Let&apos;s Build Something{" "}
              <span className="text-accent">Amazing</span>
            </h2>
            <p className="text-xl sm:text-2xl mb-10 text-gray-300 relative z-10">
              Ready to transform your online presence? Let&apos;s make it happen
              together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 relative z-10">
              <Button
                onClick={() => window.open(calUrl, "_blank")}
                size="lg"
                className="min-w-[200px]"
              >
                Book a Free Call
              </Button>
              <Button
                onClick={() => window.open(whatsappUrl, "_blank")}
                variant="secondary"
                size="lg"
                className="min-w-[200px]"
              >
                Prefer to Chat?
              </Button>
            </div>

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [1, 0.8, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent text-base font-medium">
                ✨ It&apos;s Free
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
