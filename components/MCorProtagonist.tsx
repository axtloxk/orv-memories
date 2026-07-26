"use client";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MCorProtagonist = () => {
  return (
    <div className="flex justify-between px-15 gap-10 w-full my-20">
      {/* yoo joonghyuk */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="transform-gpu will-change-transform"
        style={{
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "subpixel-antialiased",
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
          }}
          transition={{ duration: 0.4 }}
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
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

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

      {/* kim dokja */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="transform-gpu will-change-transform"
        style={{
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "subpixel-antialiased",
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
          }}
          transition={{ duration: 0.4 }}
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
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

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
  );
};

export default MCorProtagonist;
