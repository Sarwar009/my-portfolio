import React, { useState } from 'react';
import { profileData, skills, projects, education } from '../data/index.jsx';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Education from './Education';
import Contact from './Contact';
import Footer from './Footer';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 transition-colors duration-300">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Hero profileData={profileData} />
        <About />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Education education={education} />
        <Contact email={profileData.email} />
        <Footer />
      </div>
    </div>
  );
};

export default App;