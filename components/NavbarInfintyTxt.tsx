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
        className="font-semibold text-sm tracking-wider uppercase shrink-0"
      >
        ORV
      </Link>

      <div className="relative flex items-center  justify-end overflow-hidden h-6 w-full max-w-4xl ml-4 mr-15">
        <AnimatePresence mode="wait">
          {hasMounted && (
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-sm md:text-sm italic text-neutral-300 truncate text-center w-full  "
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
