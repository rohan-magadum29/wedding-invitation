
import CurtainReveal from '@/components/CurtainReveal';
import LandingPage from './LandingPage';
export default function Home() {
  return (
    <>
    <div className='w-full mx-auto flex flex-col items-center h-full gap-4 relative'>
      <CurtainReveal />
    <LandingPage />
    
    </div>
    </>
  );
}
