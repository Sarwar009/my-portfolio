import React from 'react';
import { motion } from 'framer-motion';

const SkillCard = ({ title, skills }) => {
  const icons = {
    Frontend: '🎨',
    Backend: '⚙️',
    Tools: '🛠️',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -15 }}
      transition={{ duration: 0.5 }}
      className="group relative bg-white dark:bg-gray-700 p-6 md:p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-500 transform border border-gray-100 dark:border-gray-600 hover:border-orange-500 dark:hover:border-orange-400 overflow-hidden"
    >
      {/* Gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10 space-y-6 md:space-y-8">
        {/* Header with icon */}
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-orange-100 to-orange-50 dark:from-orange-900 dark:to-orange-800 rounded-xl flex items-center justify-center text-3xl md:text-4xl shadow-md group-hover:scale-125 group-hover:shadow-lg transition-all duration-300"
          >
            {icons[title] || '💡'}
          </motion.div>
          <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-600 to-orange-500 dark:from-orange-400 dark:to-orange-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 origin-left">
            {title}
          </h3>
        </div>

        {/* Skills tags */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 md:gap-3"
        >
          {skills.map((skill, idx) => (
            <motion.span
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.15, rotate: 5 }}
              className="inline-flex items-center px-3 md:px-4 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold bg-gradient-to-r from-orange-100 via-orange-50 to-orange-100 dark:from-orange-900/60 dark:via-orange-800/40 dark:to-orange-900/60 text-orange-800 dark:text-orange-200 hover:from-orange-200 hover:to-orange-100 dark:hover:from-orange-800 dark:hover:to-orange-700 transition-all duration-300 transform hover:shadow-md cursor-pointer group/skill border border-orange-200 dark:border-orange-700"
            >
              <span className="mr-1.5">✨</span>
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-3xl group-hover:from-orange-500/20 transition-all duration-300"></div>
    </motion.div>
  );
};

export default SkillCard;