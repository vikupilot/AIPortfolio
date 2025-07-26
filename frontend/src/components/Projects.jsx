import React, { useState } from 'react';
import { ExternalLink, Github, Calendar, Building, Zap, Code, Database } from 'lucide-react';

const Projects = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState(data[0]);

  const getProjectIcon = (type) => {
    switch (type) {
      case 'Academic Project':
        return <Code size={20} />;
      case 'Professional Project':
        return <Building size={20} />;
      case 'Internship Project':
        return <Zap size={20} />;
      default:
        return <Database size={20} />;
    }
  };

  const getProjectColor = (type) => {
    switch (type) {
      case 'Academic Project':
        return 'blue';
      case 'Professional Project':
        return 'green';
      case 'Internship Project':
        return 'purple';
      default:
        return 'gray';
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="label text-blue-400 mb-4 block">
            &gt; projects.showcase()
          </span>
          <h2 className="section-title">
            Featured Projects
          </h2>
          <p className="subtitle">
            A collection of solutions I've built and contributed to
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Project Navigation */}
          <div className="space-y-4">
            {data.map((project, index) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`w-full text-left p-4 border transition-all duration-300 ${
                  selectedProject.id === project.id
                    ? 'border-blue-400 bg-blue-400/10'
                    : 'border-gray-700 hover:border-gray-600 hover:bg-gray-800/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 bg-${getProjectColor(project.type)}-500/20 border border-${getProjectColor(project.type)}-500/30 rounded`}>
                    <div className={`text-${getProjectColor(project.type)}-400`}>
                      {getProjectIcon(project.type)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white mb-1 truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-400 mb-2">
                      {project.institution}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar size={10} />
                      {project.duration}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Project Details */}
          <div className="lg:col-span-3">
            <div className="card bg-gradient-to-br from-gray-900/50 to-gray-800/50 h-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 bg-${getProjectColor(selectedProject.type)}-500/20 border border-${getProjectColor(selectedProject.type)}-500/30 rounded-lg`}>
                    <div className={`text-${getProjectColor(selectedProject.type)}-400`}>
                      {getProjectIcon(selectedProject.type)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {selectedProject.title}
                    </h3>
                    <p className="text-blue-400 mb-2">
                      {selectedProject.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {selectedProject.duration}
                      </span>
                      <span className={`px-2 py-1 bg-${getProjectColor(selectedProject.type)}-500/20 text-${getProjectColor(selectedProject.type)}-300 rounded font-mono text-xs`}>
                        {selectedProject.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="p-2 border border-gray-600 hover:border-blue-400 transition-colors group">
                    <Github size={16} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                  </button>
                  <button className="p-2 border border-gray-600 hover:border-blue-400 transition-colors group">
                    <ExternalLink size={16} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-blue-400">&gt;</span>
                  Project Overview
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-green-400">&gt;</span>
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-300">
                      <span className="text-green-400 mt-1">▸</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-purple-400">&gt;</span>
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-sm font-mono text-purple-300 hover:bg-purple-500/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Metrics */}
              <div className="pt-6 border-t border-gray-700">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-400 mb-1">
                      {selectedProject.tech.length}
                    </div>
                    <div className="text-xs text-gray-400 font-mono uppercase">
                      Technologies
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-400 mb-1">
                      {selectedProject.features.length}
                    </div>
                    <div className="text-xs text-gray-400 font-mono uppercase">
                      Features
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-400 mb-1">
                      {selectedProject.type === 'Professional Project' ? '100' : selectedProject.type === 'Academic Project' ? '85' : '90'}%
                    </div>
                    <div className="text-xs text-gray-400 font-mono uppercase">
                      Completion
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Categories Summary */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Academic Project', 'Professional Project', 'Internship Project'].map((type, index) => {
            const projectCount = data.filter(p => p.type === type).length;
            const color = getProjectColor(type);
            
            return (
              <div key={type} className={`card border-${color}-500/20 bg-gradient-to-br from-${color}-900/10 to-${color}-800/10 text-center`}>
                <div className={`inline-flex p-3 bg-${color}-500/20 border border-${color}-500/30 rounded-lg mb-4`}>
                  <div className={`text-${color}-400`}>
                    {getProjectIcon(type)}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {type}
                </h3>
                <div className={`text-3xl font-bold text-${color}-400 mb-2`}>
                  {projectCount}
                </div>
                <p className="text-sm text-gray-400">
                  {type === 'Academic Project' ? 'Learning focused projects' :
                   type === 'Professional Project' ? 'Production applications' :
                   'Real-world experience'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;