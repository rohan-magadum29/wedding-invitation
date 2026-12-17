
'use client';
import { Phone } from "lucide-react";
import { motion } from "motion/react";
import MainFrame from "./MainFrame";
import MotionImage from "./MotionImage";
import MusicButton from "./MusicButton";
import dynamic from "next/dynamic";
import WeddingFrame from "./WeddingFrame";
const CoupleCarousel =  dynamic(
  () => import("./CoupleCarousel"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full aspect-3/4 animate-pulse" />
    ),
  }
);
const LandingPage = ({
  isPlayingMusic ,
  setIsPlayingMusic
} : {
  isPlayingMusic : boolean,
  setIsPlayingMusic : React.Dispatch<React.SetStateAction<boolean>>
}) => {
  const scrollToId = (id : string) => {
  const element  = document.getElementById(id)
  element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
  return (
    <>
   <div className="flex justify-center items-center w-full">
<MotionImage src={"/Images/Shehnai.png"} alt="Shehnai Image"  width={50}
          height={50}
        initial={{y: 0,x: 0,scale : 1, }}
animate={{
  scale : [1,0.98,1,1.02,1],
  y: [0,2,0,-2, 0],
  x : [0,-2,0,2,0]
}}
transition={{
  duration: 5,
  ease: "easeInOut",
  repeat: Infinity,
  repeatType: "loop",
}}
          className="mr-4 object-contain scale-x-[-1] opacity-90"
          />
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
  className="w-fit text-center text-2xl md:text-6xl my-2 font-semibold border-t border-b border-primary px-8 py-2 "
>
  Wedding Invitation
</motion.span>
 <MotionImage src={"/Images/Shehnai.png"} alt="Shehnai Image"  width={50}
          height={50}
          animate={{
  scale : [1,0.98,1,1.02,1],
  y: [0,2,0,-2, 0],
  x : [0,-2,0,2,0]
}}
transition={{
  duration: 5,
  ease: "easeInOut",
  repeat: Infinity,
  repeatType: "loop",
}}
          className=" ml-4 object-contain opacity-90"
          />
   </div>
    <MainFrame />
    <span className="mt-32 md:mt-48"/>
    {/* <span className="text-4xl md:text-6xl border-t border-b border-primary text-center py-2 px-6 mt-32">Events</span> */}
     {/* <div className="flex items-center justify-center gap-4">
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
          </div> */}
    {/* <HaldiFrame /> */}
    <CoupleCarousel />
    <WeddingFrame />
    <a
  href="tel:+918108923820"
  className="border-2 border-primary rounded-full p-3 bg-primary fixed right-5 bottom-5 cursor-pointer z-50"
>
  <Phone className="text-white w-6 h-6" />
</a>
    <MusicButton isPlayingMusic={isPlayingMusic} setIsPlayingMusic={setIsPlayingMusic}/>
    <span className="font-medium text-2xl">Made With Love</span>
    <hr className="mt-2 w-full"/>
    </>
  );
};

export default LandingPage;
