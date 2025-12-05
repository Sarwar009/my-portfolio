import React from 'react';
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

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (sectionId) => {
    smoothScrollTo(sectionId, 1200);
  };

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 via-gray-900 to-black text-gray-400 py-12 md:py-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-900 to-gray-900/80 opacity-80 pointer-events-none"></div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand Section */}
          <div className="space-y-4 group">
            <div className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg group-hover:shadow-orange-500/50 transform group-hover:scale-125 transition-all duration-300">
                GS
              </div>
              <span className="font-black text-white text-lg bg-gradient-to-r from-white to-orange-100 bg-clip-text text-transparent group-hover:from-orange-300 group-hover:to-orange-100 transition">
                Golam Sarwar
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Full Stack Developer passionate about building innovative web solutions with cutting-edge technologies
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-black text-white text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <motion.button
                  type="button"
                  onClick={() => handleScrollToSection('hero')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300 group/link flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
                >
                  <motion.span
                    className="group-hover/link:translate-x-1 transition-transform duration-300"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                  Home
                </motion.button>
              </li>
              <li>
                <motion.button
                  type="button"
                  onClick={() => handleScrollToSection('skills')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300 group/link flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
                >
                  <motion.span
                    className="group-hover/link:translate-x-1 transition-transform duration-300"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                  >
                    →
                  </motion.span>
                  Skills
                </motion.button>
              </li>
              <li>
                <motion.button
                  type="button"
                  onClick={() => handleScrollToSection('projects')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300 group/link flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
                >
                  <motion.span
                    className="group-hover/link:translate-x-1 transition-transform duration-300"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                  >
                    →
                  </motion.span>
                  Projects
                </motion.button>
              </li>
              <li>
                <motion.button
                  type="button"
                  onClick={() => handleScrollToSection('contact')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-300 group/link flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
                >
                  <motion.span
                    className="group-hover/link:translate-x-1 transition-transform duration-300"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  >
                    →
                  </motion.span>
                  Contact
                </motion.button>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="font-black text-white text-lg">Follow Me</h3>
            <div className="flex gap-4">
              <motion.a
                href="https://github.com/Sarwar009"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.25, rotate: 360 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-lg bg-gray-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 transform hover:shadow-lg hover:shadow-orange-500/50 font-bold text-lg"
                title="GitHub"
              >
                🐙
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/sarwar009/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.25, y: -8 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-lg bg-gray-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-blue-600 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 transform hover:shadow-lg hover:shadow-blue-500/50 font-bold text-lg"
                title="LinkedIn"
              >
                💼
              </motion.a>
              <motion.a
                href="mailto:ssarwar459@gmail.com"
                whileHover={{ scale: 1.25, rotate: -360 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-lg bg-gray-800 hover:bg-gradient-to-br hover:from-red-500 hover:to-red-600 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 transform hover:shadow-lg hover:shadow-red-500/50 font-bold text-lg"
                title="Email"
              >
                ✉️
              </motion.a>
              <motion.a
                href="https://wa.me/8801998787793"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.25, y: -8 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-lg bg-gray-800 hover:bg-gradient-to-br hover:from-green-500 hover:to-green-600 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 transform hover:shadow-lg hover:shadow-green-500/50 font-bold text-lg"
                title="WhatsApp"
              >
                💬
              </motion.a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>
            &copy; {currentYear} <span className="text-white font-black">Golam Sarwar</span>. All rights reserved.
          </p>
          <p className="flex items-center gap-2 hover:text-orange-500 transition-colors duration-300">
            Designed & built with
            <span className="text-orange-500 text-lg animate-pulse">❤️</span>
            using React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;