"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Radio } from "lucide-react";

interface ConstellationTickerProps {
  messages: string[];
}

export default function ConstellationTicker({
  messages,
}: ConstellationTickerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [messages]);

  return (
    <div className="sticky top-6 z-30 w-full mb-10">
      <div className="bg-[oklch(0.12_0.02_260_/_0.85)] border border-cyan-500/40 backdrop-blur-md rounded-lg p-3.5 shadow-[0_0_20px_rgba(6,182,212,0.2)] flex items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-2 shrink-0">
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="font-bold tracking-widest text-cyan-400 uppercase hidden sm:inline">
            [Channel #BI-7623]
          </span>
        </div>
        <div className="overflow-hidden relative h-5 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${messages[index]}-${index}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 truncate text-cyan-200 font-medium italic"
            >
              {messages[index]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
