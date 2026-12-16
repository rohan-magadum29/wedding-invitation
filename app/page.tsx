
'use client';
import CurtainReveal from '@/components/CurtainReveal';
import LandingPage from '../components/LandingPage';
import { useState } from 'react';
export default function Home() {
    const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  return (
    <>
    <div className='w-full mx-auto flex flex-col items-center h-full gap-4 relative'>
      <CurtainReveal setIsPlayingMusic={setIsPlayingMusic}/>
      <LandingPage isPlayingMusic={isPlayingMusic} setIsPlayingMusic={setIsPlayingMusic}/>
    </div>
    </>
  );
}
