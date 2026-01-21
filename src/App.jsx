import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Education from './components/Education/Education';
import Training from './components/Training/Training';
import Portfolio from './components/Portfolio/Portfolio';
import ContentGallery from './components/ContentGallery/ContentGallery';
import Volunteer from './components/Volunteer/Volunteer';
import ExtraCurricular from './components/ExtraCurricular/ExtraCurricular';
import WorkExperience from './components/WorkExperience/WorkExperience';
import Achievement from './components/Achievement/Achievement';
import HireMe from './components/HireMe/HireMe';
import Contact from './components/Contact/Contact';

import { FaPaperPlane } from 'react-icons/fa'; // আইকন

function App() {
  return (
    <div style={{ position: 'relative' }}>
      
      {/* 1. Navbar (Only Logo + Hamburger) */}
      <Navbar />

     
      {/* 3. All Sections */}
      <Home />
      <About />
      <Education />
      <Training />
      <Portfolio />
      <Skills />
      <WorkExperience />
      <ContentGallery />
      <Volunteer />
      <ExtraCurricular />
      
      <Achievement />
      
      <Contact />
      <HireMe />
    </div>
  );
}

export default App;
