
"use client";

import { useState } from "react";

const CurtainReveal = ({
  setIsPlayingMusic 
} : {
  setIsPlayingMusic : Function
}) => {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <>
      {!isStarted && (
        <div className="fixed inset-0 z-100 h-full w-full object-fill">
          <img
          src="/Images/CurtainStill.png"
          alt=""
          className="fixed inset-0 z-100 h-full w-full object-fill"
        />
          <button
            onClick={() => {
              setIsStarted(true)
              setIsPlayingMusic(true)
            }}
            className="cursor-pointer font-semibold text-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fixed rounded-full z-110 bg-red-200 text-red-800 px-8 py-3  shadow-2xl"
          >
            Open Invitation
          </button>
        </div>
      )}

      {isStarted && (
        <img
          src="/videos/CurtainFinal.webp"
          alt=""
          className="fixed inset-0 z-100 h-full w-full object-fill pointer-events-none"
        />
      )}
    </>
  );
};

export default CurtainReveal;
