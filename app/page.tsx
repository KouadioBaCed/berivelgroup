import { LanguageProvider } from '@/lib/i18n/LanguageProvider';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import Sectors from '@/components/Sectors';
import Gallery from '@/components/Gallery';
import Process from '@/components/Process';
import CtaBanner from '@/components/CtaBanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingCta from '@/components/FloatingCta';

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Sectors />
        <Gallery />
        <Process />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <FloatingCta />
    </LanguageProvider>
  );
}
