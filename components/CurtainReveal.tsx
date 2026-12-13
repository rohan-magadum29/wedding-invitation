"use client";
const CurtainReveal = () => {
  return (
    <video
      autoPlay
      muted
      playsInline
      preload="auto"
      className="fixed inset-0 z-100 h-full w-full object-none pointer-events-none"
    >
      <source
        src="/videos/CurtainOpening.webm"
        type="video/webm"
      />
    </video>
  );
};

export default CurtainReveal