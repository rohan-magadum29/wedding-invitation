
"use client";

import Divider from "@/components/Divider";
import GaneshIcon from "@/components/GaneshIcon";
import { motion } from "motion/react";
import Image from "next/image";

const topText = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay : 1,
      duration: 1,
      ease: "easeOut" as const,
    },
  },
};

const fadeInVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: "easeOut" as const,
    },
  },
};

const namesContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 2,
      staggerChildren: 0.4,
    },
  },
};

const LandingPage = () => {
  return (
    <>
        <motion.span className='text-center text-4xl md:text-6xl my-2 font-medium border-t border-b border-primary px-8 py-2 '>Wedding Invitation</motion.span>
    <div className="flex min-h-dvh h-full w-full flex-col items-center justify-start relative">

    <Image src={"/Images/Frame.png"} loading="eager" fill  alt="Frame" className={"absolute -z-50 h-fit w-fit  object-top md:object-center p-4 inset-0  object-contain mask-[radial-gradient(ellipse_90%_90%_at_50%_25%,black_10%,transparent_85%)] md:mask-[radial-gradient(ellipse_90%_90%_at_50%_50%,black_10%,transparent_85%)]"}/>
    <Image src={"/Images/Frame.png"} loading="eager" fill alt="Frame" className={"absolute -z-100 h-fit w-fit blur-3xl object-top md:object-center p-4 inset-0 object-contain"}/>

      {/* Ganesh Icon */}
      <GaneshIcon className="w-12 h-12 md:h-16 md:w-16 text-primary mt-24 md:mt-28 mb-4"/>
      {/* Invitation Heading */}
      <motion.span
        variants={topText}
        initial="hidden"
        animate="visible"
        className="text-sm md:text-4xl font-semibold"
      >
        शुभविवाह
      </motion.span>

      {/* Invitation Subtitle */}
      <motion.span
        variants={topText}
        initial="hidden"
        animate="visible"
        className="mt-1 text-xs md:text-sm "
      >
        आपणांस आग्रहाचे निमंत्रण
      </motion.span>



        <Divider className="w-32 mt-4"/>
      {/* Couple Names */}
      <motion.div
        variants={namesContainerVariants}
        initial="hidden"
        animate="visible"
        className="mt-2 flex flex-col items-center gap-2"
      >
        {["Pooja", "&", "Dhananjay"].map((name) => (
          <motion.span
            key={name}
            variants={fadeInVariants}
            className="text-4xl md:text-5xl font-medium"
          >
            {name}
          </motion.span>
        ))}
      </motion.div>


        <motion.span className="mt-4 text-2xl md:text-3xl font-medium flex gap-2" 
          initial={{
            opacity : 0
          }}
          animate={{
            opacity : 1,
            transition : {
              delay : 3.5,
              duration : 1
            }
          }}
        >
          28th  December  2026
        </motion.span>

    </div>
    </>

  );
};

export default LandingPage;
