import React from 'react';

const Education = ({ education }) => {
  return (
    <section id="education" className="relative py-8 md:py-12 lg:py-16 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 dark:opacity-5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-orange-200 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20 space-y-4">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-300 rounded-full text-sm font-bold border border-orange-200 dark:border-orange-800">
            🎓 Academic Background
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white">
            Education
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400">
            Building a strong foundation in computer science and technology
          </p>
        </div>
        
        {/* Education Cards */}
        <div className="space-y-6 md:space-y-8">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-gray-800 p-6 md:p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-500 transform hover:-translate-y-4 border-2 border-transparent hover:border-orange-500 dark:hover:border-orange-400 overflow-hidden relative"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <span className="text-5xl md:text-6xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">🎓</span>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-600 to-orange-500 dark:from-orange-400 dark:to-orange-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 inline-block">
                        {edu.degree}
                      </h3>
                      <p className="text-base md:text-lg font-bold mt-2 text-gray-900 dark:text-white">
                        {edu.field}
                      </p>
                    </div>
                  </div>
                  <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 dark:from-orange-900/40 dark:to-orange-800/30 text-orange-600 dark:text-orange-400 rounded-lg text-sm md:text-base font-bold border border-orange-200 dark:border-orange-800">
                    {edu.year}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-6">
                  <span className="text-2xl mr-2">🏫</span>
                  <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-semibold">
                    {edu.institution}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="h-1 bg-gradient-to-r from-orange-500 via-orange-300 to-transparent rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
              </div>

              {/* Subtle corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-3xl group-hover:from-orange-500/20 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Motivational section */}
        <div className="mt-12 md:mt-20 p-6 md:p-10 bg-gradient-to-r from-orange-50/50 via-orange-50/30 to-orange-50/50 dark:from-orange-900/20 dark:via-orange-800/10 dark:to-orange-900/20 rounded-2xl border-2 border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 transition-all duration-300 shadow-lg">
          <p className="text-center text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed">
            <span className="font-black text-orange-600 dark:text-orange-400">🚀 Continuous Learning:</span> Beyond formal education, I actively engage in online courses, coding challenges, community projects, and stay updated with the latest technologies and industry best practices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;