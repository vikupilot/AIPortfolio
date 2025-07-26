import React from 'react';
import { GraduationCap, MapPin, Calendar, Award, Star } from 'lucide-react';

const Education = ({ data }) => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="label text-blue-400 mb-4 block">
            &gt; education.initialize()
          </span>
          <h2 className="section-title">
            Educational Background
          </h2>
          <p className="subtitle">
            Foundation of knowledge and continuous learning
          </p>
        </div>

        {/* Education Timeline */}
        <div className="space-y-8 mb-16">
          {data.map((edu, index) => (
            <div key={edu.id} className="relative">
              {/* Timeline Line */}
              {index < data.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-full bg-gradient-to-b from-blue-400 to-transparent opacity-30"></div>
              )}
              
              <div className="flex gap-8">
                {/* Timeline Dot */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center relative">
                    <GraduationCap size={20} className="text-white" />
                    {/* Pulse Animation */}
                    <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20"></div>
                  </div>
                </div>

                {/* Education Content */}
                <div className="flex-1">
                  <div className="card group hover:scale-105 transition-all duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {edu.degree}
                        </h3>
                        <p className="text-blue-400 text-lg mb-3">
                          {edu.institution}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {edu.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {edu.location}
                          </span>
                        </div>
                      </div>

                      {/* Grade/Achievement */}
                      <div className="mt-4 lg:mt-0">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-full">
                          <Star size={14} className="text-yellow-400" />
                          <span className="text-yellow-300 font-mono text-sm">
                            {edu.id === 1 ? 'B.Tech Graduate' : 'Senior Secondary'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Skills Learned */}
                    {edu.skills && (
                      <div className="mt-6">
                        <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                          <span className="text-purple-400">&gt;</span>
                          Key Learning Areas
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {edu.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 text-xs font-mono text-purple-300 hover:bg-purple-500/30 transition-colors"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Progress Indicator */}
                    <div className="mt-6 pt-4 border-t border-gray-700">
                      <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                        <span>Academic Journey:</span>
                        <div className="flex-1 bg-gray-700 h-1 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-1000"
                            style={{ 
                              width: `${(index + 1) * 50}%` 
                            }}
                          />
                        </div>
                        <span className="text-blue-400">
                          {index + 1}/{data.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Qualifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Certifications Preview */}
          <div className="card bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
                <Award size={24} className="text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">
                Certifications
              </h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">▸</span>
                <div>
                  <p className="text-white font-medium">OBD Power Skills Allstar Learner</p>
                  <p className="text-gray-400 text-sm">Allstate • Dec 2022</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">▸</span>
                <div>
                  <p className="text-white font-medium">Collaboration Principles and Process</p>
                  <p className="text-gray-400 text-sm">LinkedIn • Nov 2022</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-green-500/20">
              <p className="text-green-300 text-sm font-mono">
                Continuously expanding knowledge base...
              </p>
            </div>
          </div>

          {/* Learning Philosophy */}
          <div className="card bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                <Star size={24} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">
                Learning Philosophy
              </h3>
            </div>
            
            <blockquote className="text-gray-300 italic mb-4">
              "Education is not preparation for life; education is life itself. 
              Every challenge is a classroom, every project is a lesson, 
              and every failure is a stepping stone to mastery."
            </blockquote>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                <span className="text-gray-400">Continuous Learning Mindset</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span className="text-gray-400">Hands-on Problem Solving</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                <span className="text-gray-400">Knowledge Sharing & Mentoring</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-purple-500/20 text-right">
              <span className="text-purple-400 font-mono text-sm">— Learning Never Stops</span>
            </div>
          </div>
        </div>

        {/* Education Stats */}
        <div className="mt-16 card bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/20">
          <div className="text-center mb-8">
            <span className="label text-blue-400 mb-4 block">
              &gt; academic.metrics()
            </span>
            <h3 className="text-2xl font-bold text-white">
              Educational Journey Metrics
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-400">4</div>
              <div className="text-sm text-gray-400 font-mono">Years B.Tech</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-400">2+</div>
              <div className="text-sm text-gray-400 font-mono">Certifications</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-purple-400">∞</div>
              <div className="text-sm text-gray-400 font-mono">Learning Hours</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-400">2015</div>
              <div className="text-sm text-gray-400 font-mono">Journey Started</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;