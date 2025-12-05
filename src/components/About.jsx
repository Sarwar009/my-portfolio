import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="about" className="relative py-8 md:py-12 lg:py-16 px-4 bg-gradient-to-b from-white to-orange-50 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 dark:bg-orange-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-5 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-300 dark:bg-orange-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-5 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-300 rounded-full text-sm font-bold border border-orange-200 dark:border-orange-800"
          >
            👤 About Me
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-tight"
          >
            Who Am I?
          </motion.h2>
        </div>

        {/* About Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8 md:space-y-12"
        >
          {/* Programming Journey */}
          <motion.div
            variants={itemVariants}
            className="group bg-white dark:bg-gray-800 p-6 md:p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-500 border-2 border-transparent hover:border-orange-500 dark:hover:border-orange-400 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="flex items-start gap-4 md:gap-6 mb-4">
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-5xl md:text-6xl flex-shrink-0"
                >
                  🚀
                </motion.span>
                <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-600 to-orange-500 dark:from-orange-400 dark:to-orange-300 bg-clip-text text-transparent mt-2">
                  My Programming Journey
                </h3>
              </div>
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                I started my programming journey with a passion for solving real-world problems through code. What began as curiosity about how websites work evolved into a comprehensive career in full-stack development. I've spent years mastering modern web technologies, from frontend frameworks to backend architectures, constantly pushing myself to build faster, more scalable, and more user-friendly applications. Every project I undertake is an opportunity to learn something new and improve my craft.
              </p>
            </div>
          </motion.div>

          {/* Work Style */}
          <motion.div
            variants={itemVariants}
            className="group bg-white dark:bg-gray-800 p-6 md:p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 border-2 border-transparent hover:border-blue-500 dark:hover:border-blue-400 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="flex items-start gap-4 md:gap-6 mb-4">
                <motion.span
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="text-5xl md:text-6xl flex-shrink-0"
                >
                  💼
                </motion.span>
                <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent mt-2">
                  What I Love Doing
                </h3>
              </div>
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                I thrive on creating elegant solutions to complex problems. I enjoy the entire development lifecycle – from understanding user requirements and designing intuitive interfaces to optimizing performance and ensuring scalability. I'm passionate about writing clean, maintainable code and collaborating with teams to deliver exceptional products. Whether it's building RESTful APIs, crafting responsive UIs, or architecting microservices, I approach each challenge with enthusiasm and dedication. I believe in continuous improvement and love mentoring junior developers while learning from experienced colleagues.
              </p>
            </div>
          </motion.div>

          {/* Hobbies & Interests */}
          <motion.div
            variants={itemVariants}
            className="group bg-white dark:bg-gray-800 p-6 md:p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500 border-2 border-transparent hover:border-green-500 dark:hover:border-green-400 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/5 to-green-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="flex items-start gap-4 md:gap-6 mb-4">
                <motion.span
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                  className="text-5xl md:text-6xl flex-shrink-0"
                >
                  ⚡
                </motion.span>
                <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-green-600 to-green-500 dark:from-green-400 dark:to-green-300 bg-clip-text text-transparent mt-2">
                  Life Beyond Code
                </h3>
              </div>
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                When I'm not coding, you'll find me engaged in various interests that fuel my creativity and maintain a balanced lifestyle. I'm an avid sports enthusiast – football and badminton are my go-to activities for staying active and sharpening my competitive spirit. I enjoy playing video games, particularly strategy and puzzle games that challenge my problem-solving skills. I'm also passionate about reading tech blogs and staying updated with the latest industry trends. Traveling and exploring new cultures help me gain fresh perspectives and inspire new ideas for my projects.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['⚽ Football', '🏸 Badminton', '🎮 Gaming', '📚 Reading', '✈️ Traveling', '🎵 Music'].map((hobby, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-2 bg-gradient-to-r from-green-100 to-green-50 dark:from-green-900/40 dark:to-green-800/30 text-green-700 dark:text-green-400 rounded-lg text-sm font-bold text-center border border-green-200 dark:border-green-800 hover:shadow-md transition-all"
                  >
                    {hobby}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Personal Philosophy */}
          <motion.div
            variants={itemVariants}
            className="group bg-gradient-to-r from-orange-100/50 to-orange-50/50 dark:from-orange-900/20 dark:to-orange-800/10 p-6 md:p-8 lg:p-10 rounded-2xl border-2 border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 transition-all duration-300 shadow-lg relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="flex items-start gap-4 md:gap-6">
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-5xl md:text-6xl flex-shrink-0"
                >
                  ✨
                </motion.span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-orange-600 dark:text-orange-400 mb-3">
                    My Philosophy
                  </h3>
                  <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    "Code is not just about creating functionality; it's about crafting experiences that make people's lives easier. I believe in the power of technology to solve problems, create connections, and inspire change. Every line of code I write is with intention – to be efficient, maintainable, and impactful. I'm committed to staying curious, remaining humble, and continuously evolving as a developer and as a person."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
