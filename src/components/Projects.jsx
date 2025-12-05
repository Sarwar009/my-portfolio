import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = ({ projects }) => {
  return (
    <section id="projects" className="relative py-8 md:py-12 lg:py-16 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-orange-200 dark:bg-orange-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-300 dark:bg-orange-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20 space-y-4">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-300 rounded-full text-sm font-bold border border-orange-200 dark:border-orange-800">
            🎯 Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-tight">
            Featured Projects
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Showcase of my recent work and technical accomplishments
          </p>
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* View More CTA */}
        <div className="mt-12 md:mt-20 text-center">
          <a href="https://github.com/Sarwar009/"><button className="inline-flex items-center px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 hover:from-orange-600 hover:via-orange-700 hover:to-orange-600 text-white rounded-xl font-bold text-base md:text-lg transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-orange-500/50 gap-3 group">
            <span>Go to my Github</span>
            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
          </button></a>
        </div>
      </div>
    </section>
  );
};

export default Projects;