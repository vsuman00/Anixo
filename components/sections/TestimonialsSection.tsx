"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const goToPrevious = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  return (
    <section className="py-24 relative bg-linear-to-b from-zinc-900/50 via-neutral-900/70 to-neutral-900/60">
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-purple-500/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-500/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-accent/8 rounded-full blur-[100px]" />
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
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            What Our Clients <span className="text-accent">Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Don&apos;t just take our word for it
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {/* Glass Card with purple tint */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 border border-purple-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_40px_rgba(168,85,247,0.08)] relative overflow-hidden">
                {/* Glass reflection */}
                <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-purple-400/30 to-transparent" />

                {/* Quote icon */}
                <Quote className="w-12 h-12 text-purple-400/50 mb-6 relative z-10" />

                {/* Testimonial text */}
                <p className="text-xl text-gray-300 leading-relaxed mb-8 italic relative z-10">
                  &quot;{TESTIMONIALS[currentIndex].text}&quot;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white font-bold text-lg"
                    whileHover={{ scale: 1.1 }}
                  >
                    {TESTIMONIALS[currentIndex].avatar}
                  </motion.div>
                  <div>
                    <div className="font-bold text-lg text-white">
                      {TESTIMONIALS[currentIndex].author}
                    </div>
                    <div className="text-gray-400">
                      {TESTIMONIALS[currentIndex].role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="w-12 h-12 rounded-full bg-purple-500/10 backdrop-blur-sm border border-purple-500/20 hover:bg-accent hover:border-accent transition-colors flex items-center justify-center text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-accent w-8"
                      : "bg-white/20 w-2 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full bg-purple-500/10 backdrop-blur-sm border border-purple-500/20 hover:bg-accent hover:border-accent transition-colors flex items-center justify-center text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
