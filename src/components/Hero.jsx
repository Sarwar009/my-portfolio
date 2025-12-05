import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ profileData }) => {
  // অ্যানিমেশন variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      rotate: 3,
      transition: { duration: 0.3 },
    },
  };

  const buttonVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 },
    hover: { scale: 1.1, transition: { duration: 0.2 } },
  };

  // Word animation variants with typewriter effect
  const wordVariants = {
    hidden: { opacity: 0, width: 0 },
    visible: (i) => ({
      opacity: 1,
      width: "auto",
      transition: {
        delay: i * 0.5,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  // Character animation for typewriter effect with loop
  const charVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.1,
        repeat: Infinity,
        repeatDelay: 3,
      },
    }),
  };

  // Split title into words for animation
  const titleWords = profileData.title ? profileData.title.split(' ') : [];

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center py-8 md:py-12 lg:py-16 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 -z-10"></div>
      
      {/* Decorative blurred circles */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-orange-200 to-orange-100 dark:from-orange-900 dark:to-orange-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"
      ></motion.div>
      
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-tr from-orange-300 to-orange-200 dark:from-orange-800 dark:to-orange-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"
      ></motion.div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center"
        >
          
          {/* Left - Image */}
          <motion.div
            variants={imageVariants}
            whileHover="hover"
            className="flex justify-center order-2 md:order-1"
          >
            <div className="relative group">
              {/* Glowing background */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -inset-2 bg-gradient-to-r from-orange-500 via-orange-400 to-red-500 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition duration-500"
              ></motion.div>
              
              {/* Image container */}
              <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                <img
                  src={profileData.image}
                  alt="Golam Sarwar"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-600/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
              </div>
            </div>
          </motion.div>

          {/* Right - Info */}
          <motion.div
            variants={containerVariants}
            className="order-1 md:order-2 space-y-6 md:space-y-8"
          >
            {/* Welcome Badge */}
            <motion.span
              variants={itemVariants}
              className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-300 rounded-full text-sm font-bold border border-orange-200 dark:border-orange-800"
            >
              👋 Welcome to my portfolio
            </motion.span>

            {/* Main heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 via-orange-600 to-gray-900 dark:from-white dark:via-orange-400 dark:to-white bg-clip-text text-transparent leading-tight">
                {profileData.name}
              </h1>
              
              <motion.div className="text-2xl md:text-3xl lg:text-4xl font-bold text-orange-500 dark:text-orange-400 flex flex-wrap gap-3 md:gap-4">
                {titleWords.map((word, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={wordVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block px-3 md:px-4 py-1 md:py-2 rounded-lg bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/30 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700 shadow-md overflow-hidden"
                  >
                    <motion.span className="inline-block">
                      {word.split('').map((char, charIdx) => (
                        <motion.span
                          key={charIdx}
                          custom={i * word.length + charIdx}
                          variants={charVariants}
                          initial="hidden"
                          animate="visible"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </motion.span>
                  </motion.span>
                ))}
              </motion.div>
              
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg">
                Building innovative web solutions with modern technologies & best practices
              </p>
            </motion.div>
            
            {/* Contact Info Cards */}
            <motion.div variants={containerVariants} className="space-y-3 md:space-y-4">
              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.05, x: 5 }}
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-4 p-4 md:p-5 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 group border border-gray-100 dark:border-gray-700 hover:border-orange-500 dark:hover:border-orange-400"
              >
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-3xl md:text-4xl"
                >
                  ✉️
                </motion.span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">Email Address</p>
                  <p className="text-sm md:text-base font-bold text-gray-900 dark:text-white truncate group-hover:text-orange-500 transition">
                    {profileData.email}
                  </p>
                </div>
              </motion.a>

              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.05, x: 5 }}
                href={`https://wa.me/8801998787793`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 md:p-5 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 group border border-gray-100 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400"
              >
                <motion.span
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="text-3xl md:text-4xl"
                >
                  📱
                </motion.span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">WhatsApp</p>
                  <p className="text-sm md:text-base font-bold text-gray-900 dark:text-white truncate group-hover:text-green-500 transition">
                    {profileData.phone}
                  </p>
                </div>
              </motion.a>

              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.05, x: 5 }}
                href="https://drive.google.com/uc?export=download&id=1AL4fCDLseznjTLHMinl-gyUrlb11tqjM
"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 md:p-5 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 group border border-gray-100 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-400"
              >
                <motion.span
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-3xl md:text-4xl"
                >
                  📄
                </motion.span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">Download Resume</p>
                  <p className="text-sm md:text-base font-bold text-gray-900 dark:text-white truncate group-hover:text-purple-500 transition">
                    View & Download
                  </p>
                </div>
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={containerVariants}
              className="flex flex-col sm:flex-row gap-4 md:gap-6 pt-2"
            >
              <motion.a
                variants={buttonVariants}
                whileHover="hover"
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 md:px-10 py-3 md:py-4 rounded-xl font-bold text-white overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 group-hover:from-gray-800 group-hover:to-black transition duration-300"></div>
                <motion.span
                  className="relative text-lg"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🐙
                </motion.span>
                <span className="relative font-semibold">GitHub</span>
              </motion.a>

              <motion.a
                variants={buttonVariants}
                whileHover="hover"
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 md:px-10 py-3 md:py-4 rounded-xl font-bold text-white overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-blue-500/50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 group-hover:from-blue-700 group-hover:to-blue-600 transition duration-300"></div>
                <motion.span
                  className="relative text-lg"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💼
                </motion.span>
                <span className="relative font-semibold">LinkedIn</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;