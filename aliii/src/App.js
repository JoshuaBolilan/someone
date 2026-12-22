import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import CelestialAtmosphere from './components/CelestialAtmosphere';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PersonalLetterSection from './components/PersonalLetterSection';
import VerseGallerySection from './components/VerseGallerySection';
import InteractiveVerseCards from './components/InteractiveVerseCards';
import MemoriesGallerySection from './components/MemoriesGallerySection';
import LittleRemindersSection from './components/LittleRemindersSection';
import FinalSurpriseSection from './components/FinalSurpriseSection';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <CelestialAtmosphere />
        <Navbar />
        <main id="main-content" className="app-main">
          <HeroSection />
          <PersonalLetterSection />
          <VerseGallerySection />
          <InteractiveVerseCards />
          <MemoriesGallerySection />
          <LittleRemindersSection />
          <FinalSurpriseSection />
        </main>
        <Footer />
        <MusicPlayer />
      </div>
    </ThemeProvider>
  );
}

export default App;
