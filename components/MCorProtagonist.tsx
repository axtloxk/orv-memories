"use client";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useTypewriter from "./custom-hooks/useTypewriter/useTypewriter";

const MCorProtagonist = () => {
  const joonghyukRegrets = [
    "Tell me, you fool. If I continue to regress, will I ever get to meet you again?",
    "I have lived countless lives, but I have never once been happy.",
  ];
  const dokjaRegrets = [
    "Eat dirt, Yoo Joonghyuk.",
    "If I was really a god then I would be the most incompetent god in the world. The most helpless god in the world who knew everything but couldn’t explain anything.",
  ];
  const dokja_Insult = useTypewriter("Eat dirt, Yoo Joonghyuk.", 51, 0, true);
  const joonghyukRef = useRef<HTMLDivElement>(null);
  const joonghyukInView = useInView(joonghyukRef, {
    once: true,
    amount: "some",
  });
  const joonghyuk_insult = useTypewriter(
    "You fool.",
    80,
    0,
    joonghyukInView ? true : false,
  );

  useEffect(() => {}, [joonghyukInView]);
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col">
      {/* SECTION 1: KIM DOKJA (Top Right) */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full">
        {/* Left Side: Space for Dokja's Regret / Text */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 max-w-lg text-left space-y-4"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-text-cold/40">
            // The Reader's Regret
          </span>
          <p className="text-zinc-400 text-lg leading-relaxed italic font-serif">
            "{dokjaRegrets[1]}"
          </p>
          <p className="text-zinc-500 text-[18px] text-lg leading-relaxed italic font-serif">
            {/* {dokja_Insult_full} */}
            {dokja_Insult}
          </p>
        </motion.div>

        {/* Right Side: Kim Dokja Card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="transform-gpu will-change-transform shrink-0"
          style={{
            backfaceVisibility: "hidden",
            WebkitFontSmoothing: "subpixel-antialiased",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative w-64 h-96 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl"
          >
            <Image
              fill
              loading="eager"
              src="/orv-dokja/dokja-6.jpg"
              alt="Kim Dokja"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="256px"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

            {/* Floating Content */}
            <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col gap-1 z-10">
              <span className="text-xs font-semibold tracking-widest text-text-cold/50 uppercase">
                Main Character?
              </span>
              <Link
                href="/kim_dokja"
                className="text-xl text-zinc-100 hover:text-text-cold/70 transition-colors flex items-center justify-between"
              >
                Kim Dokja
                <span className="text-text-cold/70">
                  <ArrowRight width={20} />
                </span>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* SECTION 2: YOO JOONGHYUK (Pushed Down / Staggered) */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full mt-32 md:mt-48">
        {/* Left Side: Yoo Joonghyuk Card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="transform-gpu will-change-transform shrink-0 order-2 md:order-1"
          style={{
            backfaceVisibility: "hidden",
            WebkitFontSmoothing: "subpixel-antialiased",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative w-64 h-96 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl"
          >
            <Image
              fill
              loading="eager"
              src="/orv-dokja/dokjaDeath-1.jpg"
              alt="Yoo Joonghyuk"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="256px"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

            {/* Floating Content */}
            <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col gap-1 z-10">
              <span className="text-xs font-semibold tracking-widest text-text-cold/50 uppercase">
                Protagonist
              </span>
              <Link
                href="/yoo_joonghyuk"
                className="text-xl text-zinc-100 hover:text-text-cold/70 transition-colors flex items-center justify-between"
              >
                Yoo Joonghyuk
                <span className="text-text-cold/70">
                  <ArrowRight width={20} />
                </span>
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Space for Joonghyuk's Regret / Text */}
        <motion.div
          ref={joonghyukRef}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 max-w-lg text-left space-y-4 order-1 md:order-2"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-text-cold/40">
            // The Regressor's Burden
          </span>
          <p className="text-zinc-400 text-lg leading-relaxed italic font-serif">
            "{joonghyukRegrets[0]}"
          </p>
          <p className="text-zinc-500 text-[18px] text-lg leading-relaxed italic font-serif">
            {joonghyuk_insult}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default MCorProtagonist;
