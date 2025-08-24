import React from 'react';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'Black Virtual Career Fair via Upwork',
      position: 'Virtual Administrative Assistant | Freelance',
      period: '2019 - 2025',
      location: 'Remote',
      type: 'Freelance',
      achievements: [
        'Supported small business clients with comprehensive admin tasks, inbox management, and data entry',
        'Managed appointment scheduling and customer communication across multiple time zones',
        'Provided basic technical support including platform navigation and troubleshooting',
        'Utilized productivity tools like Google Workspace, Pipeline, and Zoom for remote collaboration'
      ],
      color: 'from-green-500 to-emerald-600'
    },
    {
      company: 'Concentrix',
      position: 'Fraud Specialist',
      period: 'Jul - Dec 2023',
      location: 'Cebu, Philippines',
      type: 'Full-time',
      achievements: [
        'Investigated suspicious activities and conducted thorough identity verification processes',
        'Resolved sensitive customer issues related to account security with empathy and professionalism',
        'Collaborated with customers to confirm transaction legitimacy and initiated protective measures',
        'Documented case resolutions and contributed to fraud prevention procedure improvements'
      ],
      color: 'from-red-500 to-pink-600'
    },
    {
      company: 'Insular Life',
      position: 'Financial Advisor',
      period: '2018 - 2022',
      location: 'Cebu, Philippines',
      type: 'Full-time',
      achievements: [
        'Educated clients on insurance and investment products with tailored recommendations',
        'Built strong customer relationships through needs-based selling and consistent follow-ups',
        'Processed applications and ensured compliance with financial regulations',
        'Consistently exceeded sales targets while maintaining high client satisfaction ratings'
      ],
      color: 'from-blue-500 to-indigo-600'
    },
    {
      company: 'Teleperformance',
      position: 'Chat Support Representative',
      period: '2019 - 2020',
      location: 'Cebu, Philippines',
      type: 'Full-time',
      achievements: [
        'Provided remote support for smart home products including security cameras and doorbells',
        'Resolved software, app, and connectivity issues across iOS/Android platforms',
        'Assisted customers with device installation, firmware updates, and troubleshooting',
        'Maintained high customer satisfaction through timely, solution-focused responses'
      ],
      color: 'from-purple-500 to-violet-600'
    },
    {
      company: 'Teleperformance',
      position: 'Customer Service Representative',
      period: '2015 - 2019',
      location: 'Cebu, Philippines',
      type: 'Full-time',
      achievements: [
        'Provided Tier 1 technical support for broadband and landline services',
        'Resolved connectivity, hardware setup, and service outage issues',
        'Transitioned to back office operations handling advanced line diagnostics',
        'Assisted field technicians with onsite repairs and tracked issues in CRM systems'
      ],
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section id="experience" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Work <span className="text-blue-600">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A decade of progressive experience delivering excellence across 
            diverse industries and challenging environments.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-8 ${
                  index % 2 === 0 ? '' : 'lg:grid-flow-col-dense'
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden lg:block absolute left-1/2 top-8 transform -translate-x-1/2 -translate-y-1/2">
                  <div className={`w-4 h-4 bg-gradient-to-r ${exp.color} rounded-full border-4 border-white shadow-lg`}></div>
                </div>

                {/* Content Card */}
                <div className={`${index % 2 === 0 ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
                  <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    {/* Header */}
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-600">{exp.period}</span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">{exp.type}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.position}</h3>
                      <p className="text-lg font-semibold text-gray-700 mb-2">{exp.company}</p>
                      
                      <div className="flex items-center gap-1 text-gray-500">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start gap-3">
                            <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700 text-sm leading-relaxed">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className={`hidden lg:block ${index % 2 === 0 ? 'lg:col-start-2' : 'lg:col-start-1'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;