import React from 'react';
import { Heart, Code, Coffee, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = ({ data }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' }
  ];

  const techStack = [
    'Java', 'Spring Boot', 'React.js', 'Node.js', 'MongoDB', 'Redis'
  ];

  return (
    <footer className="bg-black/50 border-t border-gray-800">
      <div className="container">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-2xl font-mono font-bold text-white mb-2">
                Vivek Kumar<span className="text-blue-400">.</span>
              </h3>
              <p className="text-blue-400 font-mono text-sm mb-4">
                Senior Software Engineer
              </p>
            </div>
            
            <p className="text-gray-400 leading-relaxed max-w-md">
              Passionate full-stack developer crafting scalable solutions and 
              innovative applications. Always learning, always building, always growing.
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Built with</span>
              <Heart size={14} className="text-red-400 animate-pulse" />
              <span>using</span>
              <Code size={14} className="text-blue-400" />
              <span>and lots of</span>
              <Coffee size={14} className="text-yellow-400" />
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-gray-700 hover:border-blue-400 transition-colors group"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
              </a>
              <a
                href="https://github.com/vikupilot"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-gray-700 hover:border-blue-400 transition-colors group"
                aria-label="GitHub"
              >
                <Github size={18} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
              </a>
              <a
                href={`mailto:${data.email}`}
                className="p-2 border border-gray-700 hover:border-blue-400 transition-colors group"
                aria-label="Email"
              >
                <Mail size={18} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-mono"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">
              Tech Stack
            </h4>
            <div className="space-y-2">
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className="text-gray-400 text-sm font-mono hover:text-blue-400 transition-colors cursor-default"
                >
                  <span className="text-blue-400 mr-2">▸</span>
                  {tech}
                </div>
              ))}
            </div>

            {/* Status */}
            <div className="pt-4 border-t border-gray-800">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-mono">Available for opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-500 text-sm font-mono">
            © {currentYear} Vivek Kumar Kushwaha. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <div className="text-gray-500 text-xs font-mono">
              Last updated: December 2024
            </div>
            
            <button
              onClick={scrollToTop}
              className="p-2 border border-gray-700 hover:border-blue-400 transition-colors group"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
            </button>
          </div>
        </div>

        {/* Terminal-style Footer */}
        <div className="py-4 border-t border-gray-800 bg-black/30">
          <div className="font-mono text-xs text-gray-500 text-center">
            <span className="text-green-400">vivek@portfolio</span>
            <span className="text-gray-400">:~$ </span>
            <span className="text-blue-400">echo</span>
            <span className="text-gray-300"> "Thanks for visiting! Let's build something amazing together."</span>
            <span className="animate-pulse">|</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;