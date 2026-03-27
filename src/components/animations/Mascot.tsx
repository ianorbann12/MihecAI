"use client";

import { motion } from "framer-motion";

export function Mascot({
  size = "md",
  animate = true,
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
  className?: string;
}) {
  const sizeMap = {
    sm: "w-8 h-8 text-lg",
    md: "w-14 h-14 text-3xl",
    lg: "w-20 h-20 text-5xl",
    xl: "w-28 h-28 text-7xl",
  };

  const content = (
    <div
      className={`${sizeMap[size]} rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center shadow-lg leading-none ${className}`}
    >
      <span role="img" aria-label="Mihec" className="block translate-y-[1px]">
        🐻
      </span>
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      className="flex justify-center"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      {content}
    </motion.div>
  );
}

export function MascotAvatar({
  gradient,
  className = "",
}: {
  gradient?: string;
  className?: string;
}) {
  return (
    <div
      style={gradient ? { background: gradient } : undefined}
      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-md leading-none ${
        gradient ? "" : "bg-gradient-to-br from-amber-300 to-orange-400"
      } ${className}`}
    >
      <span className="text-base block translate-y-[1px]" role="img" aria-label="Mihec">
        🐻
      </span>
    </div>
  );
}
