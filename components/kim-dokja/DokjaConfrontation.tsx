"use client";

import { motion } from "motion/react";
import Image from "next/image";

const customEase = [0.16, 1, 0.3, 1] as const;

export const DokjaConfrontation = () => {
  // Increased duration to 1.8s for a slower entrance
  const moveUpVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.8, ease: customEase },
    },
  };

  const moveDownVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.8, ease: customEase },
    },
  };

  const quoteVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1, ease: "easeOut" as const },
    },
  };

  return (
    <section className="max-w-5xl mx-auto  px-6 py-24 flex flex-col items-center justify-center min-h-screen space-y-16">
      {/* 1. Top Single Image */}
      <motion.div
        variants={moveUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        className="relative h-80 md:h-[380px] w-full max-w-md overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl group"
      >
        <Image
          fill
          src="/orv-dokja/dokja-part-1.jpg"
          alt="Confrontation Part 1"
          className="object-cover filter grayscale contrast-105 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 450px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 pointer-events-none" />
      </motion.div>

      {/* 2. Middle Quote */}
      <motion.div
        variants={quoteVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="max-w-2xl text-center space-y-3 px-4 py-4"
      >
        <span className="text-xs uppercase font-mono tracking-widest text-zinc-500 block">
          // Yoo Joonghyuk
        </span>
        <blockquote className="text-zinc-200 font-serif italic text-lg md:text-xl leading-relaxed border-y border-zinc-800/60 py-6">
          "Kim Dokja... do not think that dying is the only way to solve a
          scenario."
        </blockquote>
      </motion.div>

      {/* 3. Bottom 2 Images Grid */}
      <div className="grid grid-cols-1  md:grid-cols-2 gap-6 md:gap-8 w-full place-items-center items-center justify-center">
        {/* Image 2 - Moves Up Slower */}
        <motion.div
          variants={moveUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          className="relative h-40 md:h-[260px] w-[70%] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl group"
        >
          <Image
            fill
            src="/orv-dokja/dokja-part-2.jpg"
            alt="Confrontation Part 2"
            className="object-cover object-[30%_50%] filter grayscale contrast-105 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 pointer-events-none" />
        </motion.div>

        {/* Image 3 - Moves Down Slower */}
        <motion.div
          variants={moveDownVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.3, duration: 1.2, ease: customEase }}
          className="relative h-40 md:h-[260px] w-[70%] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl group"
        >
          <Image
            fill
            src="/orv-dokja/dokja-part-3.jpg"
            alt="Confrontation Part 3"
            className="object-cover object-[70%] filter grayscale contrast-105 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};

export default DokjaConfrontation;
