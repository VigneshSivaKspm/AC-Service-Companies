import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Header from './components/Header';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import QuickServiceFinder from './sections/QuickServiceFinder';
import Services from './sections/Services';
import ACSystems from './sections/ACSystems';
import CommonIssues from './sections/CommonIssues';
import CleaningServices from './sections/CleaningServices';
import Installation from './sections/Installation';
import PreventiveMaintenance from './sections/PreventiveMaintenance';
import MaintenancePlans from './sections/MaintenancePlans';
import ServicePricing from './sections/ServicePricing';
import ResidentialCooling from './sections/ResidentialCooling';
import CommercialHVAC from './sections/CommercialHVAC';
import ServiceProcess from './sections/ServiceProcess';
import EnergyAwareness from './sections/EnergyAwareness';
import ServiceAreas from './sections/ServiceAreas';
import About from './sections/About';
import Team from './sections/Team';
import WhyChooseUs from './sections/WhyChooseUs';
import BrandStats from './sections/BrandStats';
import ServiceScenarios from './sections/ServiceScenarios';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 750,
      offset: 80,
      easing: 'ease-out-cubic',
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-frost-white text-slate-deep">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-arctic-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <QuickServiceFinder />
        <Services />
        <ACSystems />
        <CommonIssues />
        <CleaningServices />
        <Installation />
        <PreventiveMaintenance />
        <MaintenancePlans />
        <ServicePricing />
        <ResidentialCooling />
        <CommercialHVAC />
        <ServiceProcess />
        <EnergyAwareness />
        <ServiceAreas />
        <About />
        <Team />
        <WhyChooseUs />
        <BrandStats />
        <ServiceScenarios />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
