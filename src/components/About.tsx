import React from 'react';
import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Clock, value: '6+', label: 'Years Experience' },
    { icon: Users, value: '3', label: 'Clients Served' },
    { icon: CheckCircle, value: '98%', label: 'Client Satisfaction' },
    { icon: Award, value: '4', label: 'Industries Mastered' },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-8">
              About <span className="text-blue-600">Me</span>
            </h2>
            
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                I'm a highly adaptable and detail-oriented professional with over 6 years of 
                experience across multiple industries including financial services, telecommunications, 
                insurance, and recruitment.
              </p>
              
              <p>
                My expertise spans fraud investigation, technical support, customer service, 
                virtual assistance, and financial advising. I have a proven track record in 
                identifying and resolving complex issues while maintaining the highest standards 
                of accuracy and client satisfaction.
              </p>
              
              <p>
                What sets me apart is my ability to adapt quickly to new environments, think 
                critically under pressure, and deliver exceptional results whether working 
                independently or as part of a team. I'm committed to operational excellence 
                and building lasting client relationships.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Education</h3>
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900">Bachelor of Science in Information Technology</h4>
                <p className="text-blue-600 font-medium">CIT-University</p>
                <p className="text-gray-600">2019 Undergrad</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-blue-600 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 text-white">
              <h3 className="text-xl font-semibold mb-4">Why Choose Me?</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span>Proven expertise across multiple industries</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span>Strong attention to detail and accuracy</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span>Excellent communication and problem-solving skills</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span>Reliable and committed to client success</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;