import React from 'react';
import SkillCard from './SkillCard';

const Skills = ({ skills }) => {
  return (
    <section id="skills" className="relative py-8 md:py-12 lg:py-16 px-4 bg-gradient-to-b from-white via-orange-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-200 dark:bg-orange-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-5 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300 dark:bg-orange-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-5 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20 space-y-4">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-300 rounded-full text-sm font-bold border border-orange-200 dark:border-orange-800">
            💪 My Expertise
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-tight">
            Skills & Technologies
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            I'm proficient in a comprehensive range of modern technologies and tools to build scalable applications
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          <SkillCard title="Frontend" skills={skills.frontend} />
          <SkillCard title="Backend" skills={skills.backend} />
          <SkillCard title="Tools" skills={skills.tools} />
        </div>

        {/* Bottom Stats/CTA */}
        <div className="mt-12 md:mt-20 p-6 md:p-10 bg-gradient-to-r from-orange-100/50 via-orange-50/50 to-orange-100/50 dark:from-orange-900/20 dark:via-orange-800/10 dark:to-orange-900/20 rounded-2xl border-2 border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 transition-all duration-300 shadow-lg">
          <p className="text-center text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed">
            <span className="font-black text-orange-600 dark:text-orange-400">⚡ Always Learning:</span> I'm committed to continuous learning and staying updated with the latest industry trends and best practices
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;