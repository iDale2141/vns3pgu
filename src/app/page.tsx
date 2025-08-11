import Hero from '@/components/sections/Hero';
import Section1 from '@/components/sections/Section1';
import Section2 from '@/components/sections/Section2';
import Yotpo from '@/components/sections/Yotpo';
import Section3 from '@/components/sections/Section3';
import Section4 from '@/components/sections/Section4';
import Section5 from '@/components/sections/Section5';
import Section6 from '@/components/sections/Section6';
import CollapsiblePanels from '@/components/sections/CollapsiblePanels';
import Section7 from '@/components/sections/Section7';
import Footer from '@/components/Footer';


export default function Home() {
  return (
    <>
      <div className="lg:bg-[url('/1682937100067_black_geo_ver_min.webp')] sm:bg-none w-full h-full bg-fixed bg-cover">
        <div className="lg:mx-[10%] sm:mx-auto">
          <div className="bg-white lg:px-20 px-2 pt-5 pb-5">
            <Hero/>
            <Section1/>
            <Section2/>
            <Yotpo/>
            <Section3/>
            <Section4/>
            <Section5/>
            <Section6/>
            <CollapsiblePanels/>
            <Section7/>
            <Footer/>
          </div>
        </div>
      </div>
    </>
  );
}