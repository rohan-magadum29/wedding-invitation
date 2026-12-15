
"use client";

import { Phone } from "lucide-react";
import { motion } from "motion/react";
import HaldiFrame from "./HaldiFrame";
import MainFrame from "./MainFrame";
import MusicButton from "./MusicButton";
import WeddingFrame from "./WeddingFrame";
const LandingPage = () => {
  const scrollToId = (id : string) => {
  const element  = document.getElementById(id)
  element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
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
    <span className="text-4xl md:text-6xl border-t border-b border-primary text-center py-2 px-6 mt-32">Events</span>
     <div className="flex items-center justify-center gap-4">
             <button
              onClick={() => {
                scrollToId('haldi')
              }}
                    className="cursor-pointer font-sans mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-8 py-2.5 text-sm font-semibold text-white shadow-md"
                  >
                    हळद
                  </button>
                  <button
                   onClick={() => {
                scrollToId('lagna')
              }}
                    className="cursor-pointer font-sans mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-8 py-2.5 text-sm font-semibold text-white shadow-md"
                  >
                    लग्न
                  </button>
          </div>
    <HaldiFrame />
    <WeddingFrame />
    <a
  href="tel:+918108923820"
  className="border-2 border-primary rounded-full p-3 bg-primary fixed right-5 bottom-5 cursor-pointer"
>
  <Phone className="text-white w-6 h-6" />
</a>
    <MusicButton />
    <span className="font-medium text-2xl">Made With Love</span>
    <hr className="mt-2 w-full"/>
    </>
  );
};

export default LandingPage;
