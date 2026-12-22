import { Suspense, lazy, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { MotionConfig } from 'framer-motion';

const About = lazy(() => import('./components/About'));
const ProductShowcase = lazy(() => import('./components/ProductShowcase'));
const Services = lazy(() => import('./components/Services'));
const EcomBusyIntegration = lazy(() => import('./components/EcomBusyIntegration'));
const EnquiryForm = lazy(() => import('./components/EnquiryForm'));
const Footer = lazy(() => import('./components/Footer'));
const WhatsAppButton = lazy(() => import('./components/WhatsAppButton'));

function App() {
  const footerRef = useRef(null);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={
          <div role="status" aria-label="Loading sections" className="grid justify-items-center bg-[#073c32] pt-4 pb-10">
            <div className="loading-track" />
          </div>
        }>
          <ProductShowcase />
          <About />
          <Services />
          <EcomBusyIntegration />
          <EnquiryForm />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer ref={footerRef} />
        <WhatsAppButton footerRef={footerRef} />
      </Suspense>
    </MotionConfig>
  );
}

export default App;
