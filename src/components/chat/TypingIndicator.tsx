"use client";

import { motion } from "framer-motion";
import { MascotAvatar } from "@/components/animations/Mascot";

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      role="status"
      aria-label="Mihec piše odgovor"
      className="flex gap-3 justify-start"
    >
      <MascotAvatar className="mt-1" />
      <div className="bg-white border border-gray-100 rounded-3xl rounded-tl-lg px-5 py-3.5 flex items-center gap-2 shadow-md">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-amber-400 to-orange-400"
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
