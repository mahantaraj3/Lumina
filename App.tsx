import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import Work from './components/Work';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="bg-background min-h-screen text-primary selection:bg-accent/30 selection:text-white font-sans overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        <Expertise />
        <Work />
        <Certifications />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;