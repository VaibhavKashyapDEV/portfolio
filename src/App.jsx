import { useState } from 'react';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ComingSoon from './components/ComingSoon.jsx';

function App() {
  const [preloadComplete, setPreloadComplete] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);

  if (showComingSoon) {
    return <ComingSoon onBack={() => setShowComingSoon(false)} />;
  }

  return (
    <main>
      <Hero onPreloadComplete={() => setPreloadComplete(true)} />
      {preloadComplete && (
        <div className="animate-fade-in-up">
          <Navbar />
          <About />
          <Services />
          <Projects onCtaClick={() => setShowComingSoon(true)} />
          <Contact />
          <Footer />
        </div>
      )}
    </main>
  );
}

export default App;
