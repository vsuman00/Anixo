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
              "glass-card",
              "bg-white/70 dark:bg-slate-900/50",
              "border border-white/50 dark:border-blue-500/20",
              "shadow-glass dark:shadow-glass-dark",
              "hover:bg-white/80 dark:hover:bg-slate-900/70 hover:border-blue-200/50 dark:hover:border-blue-500/30 hover:shadow-glass-lg dark:hover:shadow-glass-dark-lg",
              "relative overflow-hidden",
              "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 dark:before:from-blue-500/5 before:via-transparent before:to-transparent before:pointer-events-none",
            ]
          : [
              "bg-white dark:bg-gray-900",
              "border border-slate-200 dark:border-gray-800",
              "shadow-lg",
              "hover:shadow-xl",
            ],
        className
      )}
      {...props}
    >
      {glass && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 dark:via-blue-400/20 to-transparent" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
