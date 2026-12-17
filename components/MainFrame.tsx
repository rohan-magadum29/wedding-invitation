import Divider from "@/components/Divider";
import GaneshIcon from "@/components/GaneshIcon";
import { motion } from "motion/react";
import Image from "next/image";
import MotionImage from "./MotionImage";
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

const MainFrame = () => {
  return (
    <div className="flex flex-col w-full items-center justify-start relative max-w-sm md:max-w-xl">


     <div className="absolute inset-0 -z-10 h-140 md:h-200">
        <Image
                sizes="80vw"
          src="/Images/Frame.png"
          fill
          alt="Frame"
          loading="eager"
          className="object-cover p-4 object-top
          mask-[radial-gradient(ellipse_90%_90%_at_50%_50%,black_45%,transparent_60%)]
          md:object-center
          "
        />
      </div>

      <GaneshIcon className="w-12 h-12 md:h-16 md:w-16 text-primary mt-24 md:mt-40 mb-2"/>
      <motion.span
        variants={topText}
        initial="hidden"
        animate="visible"
        className="text-xl md:text-3xl font-semibold"
      >
        शुभविवाह
      </motion.span>

      <motion.span
        variants={topText}
        initial="hidden"
        animate="visible"
        className="text-sm "
      >
        आपणांस आग्रहाचे निमंत्रण
      </motion.span>



        <Divider className="w-32 mt-4 md:mt-12"/>
      <motion.div
        variants={namesContainerVariants}
        initial="hidden"
        animate="visible"
        className="mt-2 flex flex-col items-center gap-1.5"
      >
        {["Pooja", "&", "Dhananjay"].map((name) => (
          <motion.span
            key={name}
            variants={fadeInVariants}
            className="text-4xl md:text-5xl  font-medium"
          >
            {name}
          </motion.span>
        ))}
      </motion.div>


        <motion.span className="mt-4 md:mt-12 text-2xl md:text-4xl font-medium flex gap-2" 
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

         <MotionImage src={"/Images/Groom_Bride.png"} alt="Groom Bride Graphic" width={250} height={250} className="absolute mt-52 md:mt-80 -z-10 opacity-7.5"/>
    </div>
  )
}

export default MainFrame