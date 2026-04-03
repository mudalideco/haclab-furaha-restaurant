import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import AboutStory from '@/components/sections/AboutStory';
import SignatureDishes from '@/components/sections/SignatureDishes';
import TheExperience from '@/components/sections/TheExperience';
import CateringServices from '@/components/sections/CateringServices';
import ServicesGrid from '@/components/sections/ServicesGrid';
import MidCTA from '@/components/sections/MidCTA';
import Gallery from '@/components/sections/Gallery';
import Testimonials from '@/components/sections/Testimonials';
import WhyFuraha from '@/components/sections/WhyFuraha';
import FAQSection from '@/components/sections/FAQSection';
import VisitUs from '@/components/sections/VisitUs';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <AboutStory />
      <SignatureDishes />
      <TheExperience />
      <CateringServices />
      <ServicesGrid />
      <MidCTA />
      <Gallery />
      <Testimonials />
      <WhyFuraha />
      <FAQSection />
      <VisitUs />
      <FinalCTA />
      <Footer />
    </main>
  );
}
