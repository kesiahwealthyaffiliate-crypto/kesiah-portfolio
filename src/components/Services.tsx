import React from 'react';
import { 
  Shield, 
  Headphones, 
  Calculator, 
  Settings, 
  MessageSquare, 
  FileText, 
  Users, 
  TrendingUp 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: 'Fraud Investigation',
      description: 'Comprehensive fraud detection, identity verification, and security analysis with proven track record in financial services.',
      features: ['Identity Verification', 'Transaction Analysis', 'Risk Assessment', 'Case Documentation']
    },
    {
      icon: Headphones,
      title: 'Technical Support',
      description: 'Expert technical assistance across multiple platforms, specializing in smart home devices and connectivity solutions.',
      features: ['Device Troubleshooting', 'Software Support', 'Platform Navigation', 'Remote Assistance']
    },
    {
      icon: Calculator,
      title: 'Financial Advisory',
      description: 'Tailored financial planning and investment advice with deep understanding of insurance and investment products.',
      features: ['Investment Planning', 'Insurance Consultation', 'Needs Analysis', 'Compliance Management']
    },
    {
      icon: Settings,
      title: 'Virtual Administration',
      description: 'Complete administrative support including data entry, scheduling, and business process management.',
      features: ['Data Entry', 'Appointment Scheduling', 'Email Management', 'Process Optimization']
    },
    {
      icon: MessageSquare,
      title: 'Customer Service',
      description: 'Exceptional customer support with focus on satisfaction, retention, and relationship building.',
      features: ['Multi-channel Support', 'Issue Resolution', 'Customer Retention', 'Satisfaction Management']
    },
    {
      icon: FileText,
      title: 'Documentation',
      description: 'Meticulous record keeping, reporting, and knowledge base management for operational excellence.',
      features: ['Case Documentation', 'Report Generation', 'Knowledge Base', 'Process Documentation']
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            My <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive virtual assistance services backed by years of experience 
            and proven expertise across multiple domains.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how my expertise can help streamline your operations and drive your business forward.
            </p>
            <a 
              href="mailto:kesiah.cantila@outlook.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-50 transition-colors duration-300"
            >
              <Users className="w-5 h-5" />
              Start a Conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;