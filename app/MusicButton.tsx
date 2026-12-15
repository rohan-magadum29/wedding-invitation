"use client";

import { Volume2, VolumeOff } from "lucide-react";
import { useRef, useState } from "react";

const MusicButton = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/Music/BackgroundMusic.mp3" loop  />

      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="border-2 border-primary rounded-full p-3 bg-primary fixed left-5 bottom-5 cursor-pointer z-50"
      >
        {isPlaying ? (
          <Volume2 className="text-white w-6 h-6" />
        ) : (
          <VolumeOff className="text-white w-6 h-6" />
        )}
      </button>
    </>
  );
};

export default MusicButton;