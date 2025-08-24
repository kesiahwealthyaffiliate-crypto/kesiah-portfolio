import React from 'react';
import { Eye, Puzzle, Zap, Clock, RotateCcw, Brain, Shield, Globe } from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      icon: Eye,
      name: 'Attention to Detail',
      level: 95,
      description: 'Meticulous accuracy in data analysis and fraud detection'
    },
    {
      icon: Puzzle,
      name: 'Problem-Solving',
      level: 90,
      description: 'Complex technical issue resolution and process improvement'
    },
    {
      icon: Zap,
      name: 'Adaptability',
      level: 88,
      description: 'Quick learning and adaptation to new systems and processes'
    },
    {
      icon: Clock,
      name: 'Time Management',
      level: 92,
      description: 'Efficient prioritization and deadline management'
    },
    {
      icon: RotateCcw,
      name: 'Multitasking',
      level: 85,
      description: 'Seamless handling of multiple projects and responsibilities'
    },
    {
      icon: Brain,
      name: 'Critical Thinking',
      level: 90,
      description: 'Analytical approach to complex business challenges'
    },
    {
      icon: Shield,
      name: 'Confidentiality',
      level: 98,
      description: 'Strict adherence to privacy and security protocols'
    },
    {
      icon: Globe,
      name: 'English Fluency',
      level: 95,
      description: 'Native-level communication skills'
    }
  ];

  return (
    <section id="skills" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            My <span className="text-blue-600">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive skill set developed through years of experience across 
            diverse industries and challenging environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <skill.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {skill.name}
              </h3>

              <p className="text-gray-600 text-sm text-center mb-4">
                {skill.description}
              </p>

              {/* Skill Level Bar */}
              <div className="mb-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Proficiency</span>
                  <span className="text-sm font-bold text-blue-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;