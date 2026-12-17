
import { motion, Variants } from "motion/react";
import Image from "next/image";
import MotionImage from "./MotionImage";

const cardVariants : Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const WeddingFrame = () => {
  const mapUrl =
    "https://maps.app.goo.gl/obeZT16YHXAPYJi26";

  return (
    <motion.section
    id="lagna"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative mx-auto mb-12 flex h-fit w-full max-w-sm md:max-w-xl flex-col items-center gap-4 rounded-xl  p-5  shadow-sm"
    >
        <div className="absolute inset-0 -z-10 h-140 md:h-200">
                        <Image
                                        sizes="80vw"
                          src="/Images/WeddingBg.png"
                          fill
                          alt="Frame"
                          loading="lazy"
                          className="object-cover p-4 object-top
                          mask-[radial-gradient(ellipse_90%_90%_at_50%_50%,black_45%,transparent_60%)]
                          md:object-center
                          "
                        />
                      </div>
      {/* Header */}
      <motion.span
        variants={itemVariants}
        className="mt-48 md:mt-72 text-xs md:text-md font-semibold tracking-[0.3em] text-primary/60"
      >
        शुभ मंगलम
      </motion.span>

      <motion.span
        variants={itemVariants}
        className="text-xl md:text-2xl font-semibold text-primary"
      >
        ✨ शुभविवाह ✨
      </motion.span>

      {/* Divider */}
      <motion.div
        variants={itemVariants}
        className="flex w-1/2 items-center gap-3"
      >
        <div className="h-px flex-1 bg-primary/30" />
        <span className="text-xs md:text-sm text-primary">✦</span>
        <div className="h-px flex-1 bg-primary/30" />
      </motion.div>

      {/* Date and time */}
      <motion.span
        variants={itemVariants}
        className="mt-2 md:mt-8 text-3xl md:text-4xl text-center font-semibold text-primary"
      >
        २८ डिसेंबर २०२६
      </motion.span>

      <motion.span
        variants={itemVariants}
        className="text-lg md:text-xl font-medium text-primary/80"
      >
        सायंकाळी ५:००
      </motion.span>

      <motion.div
        variants={itemVariants}
        className="my-1 h-px w-2/3 md:w-1/2 bg-primary/25"
      />

      {/* Venue */}
      <motion.div
        variants={itemVariants}
        className="mt-24 md:mt-52 flex flex-col items-center gap-2"
      >
        <span className="text-lg font-semibold text-primary">
          स्थळ
        </span>

        <span className="text-base font-sans font-semibold text-primary">
          आगरी समाज हॉल
        </span>

        <span className="font-sans text-center text-sm leading-6 text-primary/80">
          साई मंदिर, नेरळ,
          <br />
          ता. कर्जत, जि. रायगड – 410101
        </span>
      </motion.div>

      {/* Google Maps button */}
      <motion.a
        variants={itemVariants}
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="font-sans mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-md"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        View on Google Maps
      </motion.a>

      <motion.div
        variants={itemVariants}
        className="mt-2 h-px w-full bg-primary/30"
      />

      {/* Footer */}
      <motion.span
        variants={itemVariants}
        className="text-center text-sm font-medium leading-6 text-primary"
      >
        आपल्या उपस्थितीने सोहळ्याची
        <br />
        शोभा वाढवावी!
      </motion.span>

      <motion.span
        variants={itemVariants}
        className="text-lg text-primary/60"
      >
        ✦ ❀ ✦
      </motion.span>
       <MotionImage src={"/Images/Hawan.png"} alt="Groom Bride Graphic" width={250} height={250} className="absolute mt-52 md:mt-80 -z-10 opacity-7.5"/>
    </motion.section>
  );
};

export default WeddingFrame;
