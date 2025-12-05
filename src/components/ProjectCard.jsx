import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const featureVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -15 }}
      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-orange-500/30 overflow-hidden transition-all duration-500 border border-gray-100 dark:border-gray-700 hover:border-orange-500 dark:hover:border-orange-400 h-full flex flex-col relative"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {/* Header with gradient */}
      <div className="relative bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 text-white p-6 md:p-8 overflow-hidden">
        {/* Animated overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-orange-600 via-orange-700 to-red-600 transition-opacity duration-500"></div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <motion.h3
                className="text-2xl md:text-3xl font-black mb-2 transform group-hover:scale-105 group-hover:-translate-x-1 transition duration-300"
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
                {project.name}
              </motion.h3>
              <motion.p
                className="text-orange-100 text-sm md:text-base leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                {project.description}
              </motion.p>
            </div>
            <motion.span
              className="text-3xl md:text-4xl flex-shrink-0"
              animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ scale: 1.5, rotate: 20 }}
            >
              🚀
            </motion.span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 p-6 md:p-8 flex flex-col space-y-6 md:space-y-8 relative z-10">
        
        {/* Features */}
        <motion.div
          className="space-y-3 md:space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          <div className="flex items-center gap-3">
            <motion.span
              className="text-2xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✨
            </motion.span>
            <h4 className="font-bold text-orange-600 dark:text-orange-400 text-base md:text-lg">
              Key Features
            </h4>
          </div>
          <ul className="space-y-2 md:space-y-3 ml-2 md:ml-3">
            {project.features.map((feature, idx) => (
              <motion.li
                key={idx}
                variants={featureVariants}
                className="flex items-start text-sm md:text-base group/item"
              >
                <motion.span
                  className="text-orange-500 mr-3 flex-shrink-0 mt-1 text-lg"
                  animate={{ rotate: [0, 180, 360] }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ rotate: 180, scale: 1.25 }}
                >
                  ✓
                </motion.span>
                <span className="text-gray-700 dark:text-gray-300 group-hover/item:text-orange-500 group-hover/item:font-semibold transition duration-300">
                  {feature}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Technologies */}
        <motion.div
          className="space-y-3 md:space-y-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3">
            <motion.span
              className="text-2xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ⚛️
            </motion.span>
            <h4 className="font-bold text-orange-600 dark:text-orange-400 text-base md:text-lg">
              Tech Stack
            </h4>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {project.technologies.map((tech, idx) => (
              <motion.span
                key={idx}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="inline-flex items-center px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-bold bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-gray-200 hover:from-orange-100 hover:to-orange-50 dark:hover:from-orange-900/40 dark:hover:to-orange-800/40 hover:text-orange-600 dark:hover:text-orange-400 transition-all duration-300 shadow-md"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Challenges */}
        {/* {project.challenges && (
          <motion.div
            className="space-y-3 md:space-y-4 pt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <motion.span
                className="text-2xl"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🔥
              </motion.span>
              <h4 className="font-bold text-red-600 dark:text-red-400 text-base md:text-lg">
                Challenges Faced
              </h4>
            </div>
            <ul className="space-y-2 ml-2 md:ml-3">
              {project.challenges.map((challenge, idx) => (
                <motion.li
                  key={idx}
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start text-xs md:text-sm text-gray-600 dark:text-gray-400 group/item"
                >
                  <motion.span
                    className="text-red-500 mr-2 flex-shrink-0 mt-1"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
                  >
                    ⚠️
                  </motion.span>
                  <span className="group-hover/item:text-red-500 transition duration-300">
                    {challenge}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )} */}

        {/* Improvements */}
        {project.improvements && (
          <motion.div
            className="space-y-3 md:space-y-4 pt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-3">
              <motion.span
                className="text-2xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                🎯
              </motion.span>
              <h4 className="font-bold text-green-600 dark:text-green-400 text-base md:text-lg">
                Future Improvements
              </h4>
            </div>
            <ul className="space-y-2 ml-2 md:ml-3">
              {project.improvements.map((improvement, idx) => (
                <motion.li
                  key={idx}
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start text-xs md:text-sm text-gray-600 dark:text-gray-400 group/item"
                >
                  <motion.span
                    className="text-green-500 mr-2 flex-shrink-0 mt-1"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
                  >
                    💡
                  </motion.span>
                  <span className="group-hover/item:text-green-500 transition duration-300">
                    {improvement}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Links - Bottom Section */}
        <div className="pt-4 md:pt-6 mt-auto border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 font-bold uppercase tracking-widest">
            📎 View Project
          </p>
          <div className="flex flex-wrap gap-3 md:gap-4">
            <motion.a
              href={project.links.client}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-400 rounded-lg text-xs md:text-sm font-bold hover:from-orange-200 hover:to-orange-100 dark:hover:from-orange-900/60 dark:hover:to-orange-800/50 transition-all duration-300 gap-2 group/link border border-orange-200 dark:border-orange-800 shadow-md"
            >
              <motion.span
                className="text-lg"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔗
              </motion.span>
              Client
            </motion.a>
            {project.links.server && (
              <motion.a
              href={project.links.server}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-400 rounded-lg text-xs md:text-sm font-bold hover:from-orange-200 hover:to-orange-100 dark:hover:from-orange-900/60 dark:hover:to-orange-800/50 transition-all duration-300 gap-2 group/link border border-orange-200 dark:border-orange-800 shadow-md"
            >
              <motion.span
                className="text-lg"
                animate={{ rotate: [0, -15, 15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                ⚙️
              </motion.span>
              Server
            </motion.a>
            )}
            {project.links.live && (
              <motion.a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-green-50 dark:from-green-900/40 dark:to-green-800/30 text-green-600 dark:text-green-400 rounded-lg text-xs md:text-sm font-bold hover:from-green-200 hover:to-green-100 dark:hover:from-green-900/60 dark:hover:to-green-800/50 transition-all duration-300 gap-2 group/link border border-green-200 dark:border-green-800 shadow-md"
              >
                <motion.span
                  className="text-lg"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🌐
                </motion.span>
                Live Demo
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;