import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import AboutSection from './components/AboutSection';
import AdhesivesSection from './components/AdhesivesSection';
import ContactSection from './components/ContactSection';
import DivisionsSection from './components/DivisionsSection';
import FeatureStrip from './components/FeatureStrip';
import Footer from './components/Footer';
import HeroSlider from './components/HeroSlider';
import MaintenanceSection from './components/MaintenanceSection';
import Navbar from './components/Navbar';
import PartnersSection from './components/PartnersSection';
import ServicesSection from './components/ServicesSection';
import SpecificationsSection from './components/SpecificationsSection';
import StatsSection from './components/StatsSection';
import TeamSection from './components/TeamSection';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: false,
      offset: 20,
      disable: false,
    });

    const handleRefresh = () => {
      AOS.refreshHard();
    };

    window.addEventListener('load', handleRefresh);
    window.addEventListener('resize', handleRefresh);

    const timer = window.setTimeout(handleRefresh, 300);

    return () => {
      window.removeEventListener('load', handleRefresh);
      window.removeEventListener('resize', handleRefresh);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#121212]">
      <Navbar />
      <main>
        <HeroSlider />
        <FeatureStrip />
        <DivisionsSection />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <AdhesivesSection />
        <MaintenanceSection />
        <TeamSection />
        <SpecificationsSection />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
