
"use client";

import { motion } from "motion/react";
import MainFrame from "./MainFrame";
import HaldiFrame from "./HaldiFrame";
import WeddingFrame from "./WeddingFrame";
const LandingPage = () => {
  return (
    <>
        <motion.span
  initial={{
    clipPath: "inset(0 50% 0 50%)",
  }}
  animate={{
    clipPath: "inset(0 0% 0 0%)",
  }}
  transition={{
    duration: 2,
    ease: "easeInOut",
  }}
  className="inline-block text-center text-4xl md:text-6xl my-2 font-semibold border-t border-b border-primary px-8 py-2 "
>
  Wedding Invitation
</motion.span>
    <MainFrame />
    <span className="text-4xl md:text-6xl border-t border-b border-primary text-center py-2 px-6 mt-8 mb-8">Events</span>
    <HaldiFrame />
    <WeddingFrame />
    <hr className="mt-2 w-full"/>
    </>
  );
};

export default LandingPage;
