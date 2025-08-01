import { useRef } from 'react';
import Hero from './components/Hero';
import VideoSection from './components/VideoSection';
import FormSection from './components/FormSection';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="min-h-screen">
      <Hero onScrollToForm={scrollToForm} />
      <VideoSection />
      <div ref={formRef}>
        <FormSection />
      </div>
      <TrustSection />
      <Footer />
    </div>
  );
}

export default App;

