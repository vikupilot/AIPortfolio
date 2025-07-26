import React, { useState } from 'react';
import { MapPin, Calendar, ChevronRight, Building } from 'lucide-react';

const Experience = ({ data }) => {
  const [selectedExperience, setSelectedExperience] = useState(data[0]);

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="label text-blue-400 mb-4 block">
            &gt; career.timeline()
          </span>
          <h2 className="section-title">
            Professional Journey
          </h2>
          <p className="subtitle">
            A chronicle of growth, innovation, and impact
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline Navigation */}
          <div className="space-y-4">
            {data.map((exp, index) => (
              <button
                key={exp.id}
                onClick={() => setSelectedExperience(exp)}
                className={`w-full text-left p-4 border transition-all duration-300 ${
                  selectedExperience.id === exp.id
                    ? 'border-blue-400 bg-blue-400/10'
                    : 'border-gray-700 hover:border-gray-600 hover:bg-gray-800/50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white mb-1">
                      {exp.position}
                    </h3>
                    <p className="text-blue-400 text-sm mb-2">
                      {exp.company}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <ChevronRight 
                    size={16} 
                    className={`text-gray-400 transition-transform ${
                      selectedExperience.id === exp.id ? 'rotate-90 text-blue-400' : ''
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Experience Details */}
          <div className="lg:col-span-2">
            <div className="card bg-gradient-to-br from-gray-900/50 to-gray-800/50 h-full">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                  <Building size={24} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {selectedExperience.position}
                  </h3>
                  <p className="text-blue-400 text-lg mb-2">
                    {selectedExperience.company}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {selectedExperience.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {selectedExperience.location}
                    </span>
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded font-mono text-xs">
                      {selectedExperience.type}
                    </span>
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="text-blue-400">&gt;</span>
                  Key Responsibilities
                </h4>
                <ul className="space-y-3">
                  {selectedExperience.description.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-300">
                      <span className="text-blue-400 mt-1">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="text-purple-400">&gt;</span>
                  Technologies & Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedExperience.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-sm font-mono text-blue-300 hover:bg-blue-500/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="mt-8 pt-6 border-t border-gray-700">
                <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                  <span>Experience Level:</span>
                  <div className="flex-1 bg-gray-700 h-1 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-1000"
                      style={{ 
                        width: `${Math.min(100, (data.indexOf(selectedExperience) + 1) * 20)}%` 
                      }}
                    />
                  </div>
                  <span className="text-blue-400">
                    {data.indexOf(selectedExperience) + 1}/{data.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Career Progression Visualization */}
        <div className="mt-16 p-8 border border-gray-700 bg-gradient-to-r from-gray-900/50 to-gray-800/50">
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            Career Progression Timeline
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-4">
            {data.reverse().map((exp, index) => (
              <React.Fragment key={exp.id}>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mb-2">
                    {index + 1}
                  </div>
                  <div className="text-xs text-gray-400 max-w-24">
                    {exp.company.split(' ')[0]}
                  </div>
                  <div className="text-xs text-blue-400 mt-1">
                    {exp.duration.split(' – ')[0]}
                  </div>
                </div>
                {index < data.length - 1 && (
                  <ChevronRight size={16} className="text-gray-600" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;