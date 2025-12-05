import React, { useState } from 'react';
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

  const profileData = {
    name: "Golam Sarwar",
    title: "Full Stack Developer",
    email: "ssarwar459@gmail.com",
    phone: "+8801998787793",
    github: "https://github.com/Sarwar009",
    linkedin: "https://www.linkedin.com/in/sarwar009/",
    image: "https://via.placeholder.com/200",
  };

  const skills = {
    frontend: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
    backend: ["Node.js", "Express.js", "MongoDB", "Firebase", "REST API"],
    tools: ["Git", "GitHub", "VS Code", "Figma"],
  };

  const projects = [
    {
      id: 1,
      name: "Freelance Marketplace",
      description: "A full-stack platform for freelancers and clients to connect",
      technologies: ["React", "Node.js", "MongoDB", "Firebase"],
      links: {
        client: "https://github.com/Sarwar009/ph-B12A10-FreelanceMarlet-client",
        server: "https://github.com/Sarwar009/ph-B12A10-FreelanceMarlet-server",
        live: "https://freelancemarket.netlify.app/",
      },
      features: ["User Authentication", "Project Posting", "Bidding System", "Payment Integration"],
      challenges: [
        "Implementing secure payment processing with multiple gateway providers",
        "Real-time bidding system with WebSocket optimization",
        "Handling concurrent database transactions for bid management",
        "Designing scalable user rating and review system"
      ],
      improvements: [
        "Add advanced search and filtering with machine learning recommendations",
        "Implement video calling for client-freelancer meetings",
        "Create analytics dashboard for project insights",
        "Add dispute resolution system with mediation support"
      ]
    },
    {
      id: 2,
      name: "Course Management Platform",
      description: "Next.js based platform for managing and enrolling in courses",
      technologies: ["Next.js", "MongoDB", "Tailwind CSS"],
      links: {
        client: "https://github.com/Sarwar009/course-management-platform-nextjs",
        server: "https://github.com/Sarwar009/course-management-platform-nextjs-server",
        live: "https://nextjs-course-management-app.vercel.app/",
      },
      features: ["Course Management", "Student Enrollment", "Progress Tracking", "Certificate Generation"],
      challenges: [
        "Building efficient video streaming infrastructure",
        "Implementing progress synchronization across devices",
        "Creating assessment system with automated grading",
        "Optimizing performance with Next.js ISR and SSG strategies"
      ],
      improvements: [
        "Add interactive live classes with instructor-student Q&A",
        "Implement AI-powered personalized learning paths",
        "Create peer discussion forums and study groups",
        "Add mobile app for offline course content access"
      ]
    },
  ];

  const education = [
    {
      degree: "Bachelor of Science",
      field: "Computer Science",
      institution: "XYZ University",
      year: "2020",
    },
  ];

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