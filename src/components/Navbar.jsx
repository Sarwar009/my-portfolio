import React, { useState } from 'react';
import { motion } from 'framer-motion';

const smoothScrollTo = (elementId, duration = 1000) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const start = window.scrollY || document.documentElement.scrollTop;
  const target = element.getBoundingClientRect().top + start;
  const distance = target - start;
  let startTime = null;

  const easeInOutQuad = (t, b, c, d) => {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  };

  const scroll = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const run = easeInOutQuad(elapsed, start, distance, duration);

    window.scrollTo(0, run);

    if (elapsed < duration) {
      requestAnimationFrame(scroll);
    }
  };

  requestAnimationFrame(scroll);
};

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScrollToSection = (sectionId) => {
    smoothScrollTo(sectionId, 1200);
    setIsMobileMenuOpen(false); // Close menu after clicking
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      // Close mobile menu when user scrolls
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen]);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-gradient-to-r from-orange-500 to-orange-600 shadow-2xl backdrop-blur-md' 
        : 'bg-gradient-to-r from-orange-400 via-orange-500 to-red-500'
    } text-white border-b border-white/10`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-5 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 bg-gradient-to-br from-white to-orange-100 rounded-xl flex items-center justify-center font-bold text-orange-600 shadow-lg group-hover:shadow-orange-500/50 group-hover:scale-110 transition-all duration-300 transform">
            GS
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl md:text-2xl font-black bg-gradient-to-r from-white via-orange-100 to-white bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 origin-left">
              Golam Sarwar
            </h2>
            <span className="text-xs md:text-sm text-orange-100 font-medium">Full Stack Developer</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <motion.button
            type="button"
            onClick={() => handleScrollToSection('hero')}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-orange-100 transition-colors duration-300 font-semibold text-sm relative group bg-transparent border-none cursor-pointer p-0"
          >
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-100 group-hover:w-full transition-all duration-300"></span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('about')}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-orange-100 transition-colors duration-300 font-semibold text-sm relative group bg-transparent border-none cursor-pointer p-0"
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-100 group-hover:w-full transition-all duration-300"></span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('skills')}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-orange-100 transition-colors duration-300 font-semibold text-sm relative group bg-transparent border-none cursor-pointer p-0"
          >
            Skills
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-100 group-hover:w-full transition-all duration-300"></span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('projects')}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-orange-100 transition-colors duration-300 font-semibold text-sm relative group bg-transparent border-none cursor-pointer p-0"
          >
            Projects
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-100 group-hover:w-full transition-all duration-300"></span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('contact')}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-orange-100 transition-colors duration-300 font-semibold text-sm relative group bg-transparent border-none cursor-pointer p-0"
          >
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-100 group-hover:w-full transition-all duration-300"></span>
          </motion.button>
        </nav>

        {/* Theme Toggle Button */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative group px-3 py-2 rounded-lg font-semibold transition-all duration-300 bg-white/15 hover:bg-white/20 backdrop-blur-md border border-white/40 hover:border-white/60 flex items-center gap-2"
          >
            <motion.div
              animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </motion.div>
          </button>

          <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => setDarkMode(!darkMode)}
            className={`relative group px-4 md:px-6 py-2.5 md:py-3 rounded-full font-semibold transition-all duration-300 overflow-hidden ${
              isHovered 
                ? 'bg-white/30 shadow-lg shadow-white/20' 
                : 'bg-white/15 hover:bg-white/20'
            } backdrop-blur-md border border-white/40 hover:border-white/60 flex items-center gap-2 transform hover:scale-105`}
          >
            {/* Animated background */}
            <div className={`absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-all duration-300 ${isHovered ? 'translate-x-full' : '-translate-x-full'}`}></div>
            
            <span className={`text-lg transition-transform duration-300 ${isHovered ? 'scale-125 rotate-12' : ''}`}>
              {darkMode ? '☀️' : '🌙'}
            </span>
            <span className="hidden sm:inline text-sm font-semibold relative z-10">
              {darkMode ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          height: isMobileMenuOpen ? 'auto' : 0,
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-gradient-to-b from-orange-500/95 to-orange-600/95 backdrop-blur-md border-t border-white/20"
      >
        <div className="flex flex-col gap-2 p-4 space-y-2">
          <motion.button
            type="button"
            onClick={() => handleScrollToSection('hero')}
            whileTap={{ scale: 0.95 }}
            className="w-full text-left px-4 py-3 text-white hover:bg-white/20 transition-all duration-300 font-semibold rounded-lg"
          >
            🏠 Home
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('about')}
            whileTap={{ scale: 0.95 }}
            className="w-full text-left px-4 py-3 text-white hover:bg-white/20 transition-all duration-300 font-semibold rounded-lg"
          >
            👤 About
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('skills')}
            whileTap={{ scale: 0.95 }}
            className="w-full text-left px-4 py-3 text-white hover:bg-white/20 transition-all duration-300 font-semibold rounded-lg"
          >
            💪 Skills
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('projects')}
            whileTap={{ scale: 0.95 }}
            className="w-full text-left px-4 py-3 text-white hover:bg-white/20 transition-all duration-300 font-semibold rounded-lg"
          >
            🎯 Projects
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handleScrollToSection('contact')}
            whileTap={{ scale: 0.95 }}
            className="w-full text-left px-4 py-3 text-white hover:bg-white/20 transition-all duration-300 font-semibold rounded-lg"
          >
            💬 Contact
          </motion.button>
        </div>
      </motion.div>

      {/* Animated gradient underline */}
      <div className={`h-1 bg-gradient-to-r from-transparent via-white to-transparent transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}></div>
    </nav>
  );
};

export default Navbar;