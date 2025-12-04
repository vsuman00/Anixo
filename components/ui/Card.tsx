"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export default function Card({
  children,
  className,
  hover = true,
  glass = true,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "rounded-2xl p-6 transition-all duration-300",
        glass
          ? [
              "bg-white/5 backdrop-blur-xl",
              "border border-white/10",
              "shadow-glass",
              "hover:bg-white/8 hover:border-white/15 hover:shadow-glass-lg",
              // Glass reflection
              "relative overflow-hidden",
              "before:absolute before:inset-0 before:bg-linear-to-br before:from-white/5 before:via-transparent before:to-transparent before:pointer-events-none",
            ]
          : [
              "bg-gray-900",
              "border border-gray-800",
              "shadow-lg",
              "hover:shadow-xl",
            ],
        className
      )}
      {...props}
    >
      {/* Top edge highlight */}
      {glass && (
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
