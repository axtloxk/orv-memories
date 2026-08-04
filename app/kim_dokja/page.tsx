"use client";
import DokjaSolemnQuote from "@/components/KimDokjaINFO";
import Link from "next/link";
import { motion } from "motion/react";
import DokjaConfrontation from "@/components/kim-dokja/DokjaConfrontation";
const page = () => {
  return (
    <div>
      <motion.nav className="sticky top-0 z-50 flex items-center justify-between w-full px-6 py-3 border-b border-b-bg-melancholy bg-background/80 backdrop-blur-md">
        <Link
          href="/"
          className="font-semibold text-sm tracking-wider uppercase shrink-0 z-20"
        >
          ORV
        </Link>
      </motion.nav>
      <DokjaSolemnQuote />
      <DokjaConfrontation />
    </div>
  );
};

export default page;
