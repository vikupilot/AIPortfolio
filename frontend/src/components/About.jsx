import React from 'react';
import { Code, Database, Server, Zap } from 'lucide-react';

const About = ({ data }) => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: "Full-Stack Development",
      description: "5+ years of experience in building scalable web applications"
    },
    {
      icon: <Server size={24} />,
      title: "System Architecture",
      description: "Expertise in designing robust microservices and system integration"
    },
    {
      icon: <Database size={24} />,
      title: "Data Solutions",
      description: "Proficient in database design and optimization with various technologies"
    },
    {
      icon: <Zap size={24} />,
      title: "Performance Optimization",
      description: "Focus on creating high-performance applications with best practices"
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="label text-blue-400 mb-4 block">
                &gt; whoami
              </span>
              <h2 className="section-title">
                About Me
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-body">
                {data.about}
              </p>
              
              <p className="text-body">
                Throughout my career, I've worked with leading companies like <span className="text-blue-400 font-semibold">Ferguson GCC</span>, 
                <span className="text-blue-400 font-semibold"> Allstate India</span>, and <span className="text-blue-400 font-semibold">TCS</span>, 
                where I've contributed to mission-critical applications and led development initiatives.
              </p>

              <p className="text-body">
                I'm passionate about clean code, system design, and staying updated with the latest technologies. 
                When I'm not coding, you'll find me exploring new frameworks, contributing to open source, or sharing knowledge with the developer community.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">5+</div>
                <div className="text-sm text-gray-400 font-mono uppercase tracking-wider">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
                <div className="text-sm text-gray-400 font-mono uppercase tracking-wider">Projects Completed</div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="space-y-6">
            <div className="text-center lg:text-left mb-8">
              <span className="label text-purple-400 mb-4 block">
                &gt; core.strengths()
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div 
                  key={index}
                  className="card group hover:scale-105 transition-all duration-300"
                >
                  <div className="text-blue-400 mb-4 group-hover:text-purple-400 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-white">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Tech Philosophy */}
            <div className="card bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/20">
              <div className="mb-4">
                <span className="label text-blue-400">
                  &gt; philosophy.execute()
                </span>
              </div>
              <blockquote className="text-gray-300 italic">
                "Code is poetry written in logic. Every line should tell a story, 
                every function should have a purpose, and every system should be 
                designed to evolve."
              </blockquote>
              <div className="mt-4 text-right">
                <span className="text-blue-400 font-mono">— Vivek Kumar Kushwaha</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;