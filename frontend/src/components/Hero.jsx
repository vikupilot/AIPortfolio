import React, { useEffect, useState } from 'react';
import { ChevronDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';

const Hero = ({ data }) => {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const fullText = data.name;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, [fullText]);

  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-blue-500/20 rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-purple-500/20 rotate-12 animate-pulse"></div>
      </div>

      <div className="container text-center z-10">
        {/* Greeting */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <span className="label text-blue-400">
            &gt; System.out.println("Hello World!");
          </span>
        </div>

        {/* Name with typing effect */}
        <h1 className="hero-title mb-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {text}
          {isTyping && <span className="animate-pulse">|</span>}
        </h1>

        {/* Title */}
        <h2 className="subtitle mb-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          {data.title}
        </h2>

        {/* Subtitle/Skills */}
        <p className="text-body max-w-4xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          {data.subtitle}
        </p>

        {/* Location */}
        <div className="flex items-center justify-center gap-2 mb-12 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <MapPin size={16} className="text-blue-400" />
          <span className="text-gray-400 font-mono text-sm">{data.location}</span>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
          <button 
            onClick={() => scrollToNext()}
            className="btn-primary"
          >
            Explore My Work
          </button>
          <a 
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Linkedin size={20} />
            Connect on LinkedIn
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mb-16 animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
          <a 
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-gray-600 hover:border-blue-400 transition-colors group"
          >
            <Linkedin size={24} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
          </a>
          <a 
            href={`mailto:${data.email}`}
            className="p-3 border border-gray-600 hover:border-blue-400 transition-colors group"
          >
            <Mail size={24} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
          </a>
          <a 
            href="https://github.com/vikupilot"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-gray-600 hover:border-blue-400 transition-colors group"
          >
            <Github size={24} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
          </a>
        </div>

        {/* Scroll indicator */}
        <button 
          onClick={scrollToNext}
          className="animate-bounce hover:text-blue-400 transition-colors animate-fade-in-up"
          style={{ animationDelay: '1.6s' }}
        >
          <ChevronDown size={32} />
        </button>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;