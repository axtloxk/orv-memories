"use client";
import { motion } from "motion/react";
import Link from "next/link";
const NavbarInfintyTxt = () => {
  return (
    <motion.nav className="flex justify-between w-full px-4 mt-2 border-b border-b-bg-melancholy sticky">
      <div>texts</div>
      {/* <ul className="flex gap-5">
        <motion.li>
          <Link href={"/yoo_joonhyuk"}>MC</Link>
        </motion.li>
        <motion.li>
          <Link href={"/kim_dokja"}>PROTAGonist</Link>
        </motion.li>
      </ul> */}
    </motion.nav>
  );
};

export default NavbarInfintyTxt;
