import React, { useState, useEffect } from 'react';
import { Code, Database, Cloud, Wrench } from 'lucide-react';

const Skills = ({ data }) => {
  const [animatedSkills, setAnimatedSkills] = useState([]);

  const categories = {
    'Frontend': { icon: <Code size={20} />, color: 'blue' },
    'Backend': { icon: <Database size={20} />, color: 'green' },
    'Database': { icon: <Database size={20} />, color: 'purple' },
    'DevOps': { icon: <Cloud size={20} />, color: 'orange' },
    'Architecture': { icon: <Wrench size={20} />, color: 'pink' },
    'Testing': { icon: <Wrench size={20} />, color: 'cyan' },
    'Fundamentals': { icon: <Code size={20} />, color: 'red' }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedSkills(data.technical);
    }, 500);

    return () => clearTimeout(timer);
  }, [data.technical]);

  const groupedSkills = data.technical.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="label text-blue-400 mb-4 block">
            &gt; skills.compile()
          </span>
          <h2 className="section-title">
            Technical Arsenal
          </h2>
          <p className="subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills by Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {Object.entries(groupedSkills).map(([category, skills]) => {
            const categoryInfo = categories[category] || { icon: <Code size={20} />, color: 'gray' };
            
            return (
              <div key={category} className="card hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 bg-${categoryInfo.color}-500/20 border border-${categoryInfo.color}-500/30 rounded`}>
                    <div className={`text-${categoryInfo.color}-400`}>
                      {categoryInfo.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-mono text-sm">
                          {skill.name}
                        </span>
                        <span className="text-blue-400 font-mono text-xs">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r from-${categoryInfo.color}-500 to-${categoryInfo.color}-400 transition-all duration-1000 ease-out`}
                          style={{
                            width: animatedSkills.find(s => s.name === skill.name) ? `${skill.level}%` : '0%'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Core Concepts */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <span className="label text-purple-400 mb-4 block">
              &gt; concepts.master()
            </span>
            <h3 className="text-2xl font-bold text-white">
              Core Competencies
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.concepts.map((concept, index) => (
              <div
                key={index}
                className="p-4 border border-gray-600 hover:border-purple-400 transition-all duration-300 group cursor-pointer bg-gradient-to-br from-gray-900/50 to-gray-800/50 hover:from-purple-900/20 hover:to-pink-900/20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-purple-400 group-hover:text-pink-400 transition-colors">
                    ▸
                  </span>
                  <span className="text-gray-300 group-hover:text-white transition-colors font-mono text-sm">
                    {concept}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Radar Chart Representation */}
        <div className="card bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/20">
          <div className="text-center mb-8">
            <span className="label text-blue-400 mb-4 block">
              &gt; performance.metrics()
            </span>
            <h3 className="text-2xl font-bold text-white">
              Skill Proficiency Overview
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-400">95%</div>
              <div className="text-sm text-gray-400 font-mono">Backend Development</div>
              <div className="w-full bg-gray-700 h-1 rounded">
                <div className="w-[95%] h-full bg-blue-400 rounded transition-all duration-1000" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-400">85%</div>
              <div className="text-sm text-gray-400 font-mono">Frontend Development</div>
              <div className="w-full bg-gray-700 h-1 rounded">
                <div className="w-[85%] h-full bg-green-400 rounded transition-all duration-1000" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-purple-400">80%</div>
              <div className="text-sm text-gray-400 font-mono">System Design</div>
              <div className="w-full bg-gray-700 h-1 rounded">
                <div className="w-[80%] h-full bg-purple-400 rounded transition-all duration-1000" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-400">70%</div>
              <div className="text-sm text-gray-400 font-mono">DevOps & Cloud</div>
              <div className="w-full bg-gray-700 h-1 rounded">
                <div className="w-[70%] h-full bg-orange-400 rounded transition-all duration-1000" />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-700 text-center">
            <p className="text-gray-400 font-mono text-sm">
              Continuous learning and adaptation to emerging technologies
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;