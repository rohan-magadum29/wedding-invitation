
"use client";

import { Volume2, VolumeOff } from "lucide-react";
import { useEffect, useRef } from "react";

type MusicButtonProps = {
  isPlayingMusic: boolean;
  setIsPlayingMusic: React.Dispatch<React.SetStateAction<boolean>>;
};

const MusicButton = ({
  isPlayingMusic,
  setIsPlayingMusic,
}: MusicButtonProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const isInitialRender = useRef(true);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingMusic) {
      audio.play().catch((error) => {
        console.error("Music playback failed:", error);
        setIsPlayingMusic(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlayingMusic, setIsPlayingMusic]);

  return (
    <>
      <audio ref={audioRef}  loop preload="none" >
        <source
          src="/Music/BackgroundMusic.opus"
          type="audio/webm; codecs=opus"
        />
        <source src="/Music/BackgroundMusic.mp3" type="audio/mpeg" />
        </audio>

      <button
        onClick={() => setIsPlayingMusic((prev) => !prev)}
        aria-label={isPlayingMusic ? "Pause music" : "Play music"}
        className="fixed left-5 bottom-5 z-50 cursor-pointer rounded-full border-2 border-primary bg-primary p-3"
      >
        {isPlayingMusic ? (
          <Volume2 className="h-6 w-6 text-white" />
        ) : (
          <VolumeOff className="h-6 w-6 text-white" />
        )}
      </button>
    </>
  );
};

export default MusicButton;
