
import CurtainReveal from '@/components/CurtainReveal';
import Footer from './Footer';
import LandingPage from './LandingPage';
export default function Home() {
  return (
    <>
    <div className='w-full flex flex-col items-center h-full justify-between'>
      <CurtainReveal />
    <LandingPage />
    </div>
        <Footer />
    </>
  );
}
