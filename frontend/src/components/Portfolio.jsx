import React, { useState, useEffect } from 'react';
import { mockData } from '../mock';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Education from './Education';
import Contact from './Contact';
import Footer from './Footer';
import StarsBackground from './StarsBackground';

const Portfolio = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    // Intersection Observer for active section
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe sections after loading
    setTimeout(() => {
      const sections = document.querySelectorAll('section[id]');
      sections.forEach((section) => observer.observe(section));
    }, 2500);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-text">
          Initializing Systems...
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio">
      <StarsBackground />
      <div className="space-grid" />
      
      <Header activeSection={activeSection} />
      
      <main>
        <Hero data={mockData.personal} />
        <About data={mockData.personal} />
        <Experience data={mockData.experience} />
        <Skills data={mockData.skills} />
        <Projects data={mockData.projects} />
        <Education data={mockData.education} />
        <Contact data={mockData.personal} />
      </main>
      
      <Footer data={mockData.personal} />
    </div>
  );
};

export default Portfolio;