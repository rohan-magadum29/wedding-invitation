"use client";

import { useEffect, useRef } from "react";

const CurtainReveal = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 1;
    }
  }, []);
  return (
    <video
    ref={videoRef}
      autoPlay
      muted
      playsInline
      preload="auto"
      className="fixed inset-0 z-100 h-full w-full  object-fill pointer-events-none"
    >
      <source
        src="/videos/CurtainFinal.webm"
        type="video/webm"
      />
    </video>
  );
};

export default CurtainReveal