"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { quotesData } from "../quotes";

const quotes = quotesData[0].kim_dokja.map((item) =>
  item.qoute.replace(/\s+/g, " ").trim(),
);

const NavbarInfintyTxt = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentIndex(randomIndex);
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [hasMounted]);

  return (
    <motion.nav className="sticky top-0 z-50 flex items-center justify-between w-full px-6 py-3 border-b border-b-bg-melancholy bg-background/80 backdrop-blur-md">
      <Link
        href="/"
        className="font-semibold text-sm tracking-wider uppercase shrink-0 z-20"
      >
        ORV
      </Link>

      {/* Quote Container: Dead-center, expanded max-width, no ellipsis clipping */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center overflow-hidden h-6 w-[calc(100%-120px)] max-w-5xl [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <AnimatePresence mode="wait">
          {hasMounted && (
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-sm italic text-neutral-300 whitespace-nowrap text-center shrink-0"
            >
              "{quotes[currentIndex]}"
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default NavbarInfintyTxt;
