import React from 'react';
import { ArrowDown, Download, Mail, Phone, MapPin } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgPC9wYXR0ZXJuPgogIDwvZGVmcz4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIiAvPgo8L3N2Zz4=')] opacity-20"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-8 rounded-full bg-white/10 backdrop-blur-sm border-4 border-white/20 flex items-center justify-center">
            <img src="/pic%20me.jpg" alt="My Profile Picture" className="w-full h-full rounded-full object-cover" />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            KESIAH <span className="text-yellow-400">KERENEIL</span>
            <br />
            <span className="text-2xl sm:text-3xl lg:text-4xl font-normal text-blue-100">CANTILA</span>
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl text-blue-100 mb-8 font-light">
            VIRTUAL ASSISTANT
          </h2>

          {/* Value Proposition */}
          <p className="text-lg lg:text-xl text-blue-100/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Highly adaptable professional with 6+ years of experience in fraud investigation, 
            technical support, customer service, and virtual assistance. Delivering excellence 
            across financial services, telecommunications, and business operations.
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 text-white/80">
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>+63 928 432 6646</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>kesiah.cantila@outlook.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Cebu, Philippines</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={scrollToAbout}
              className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              View My Work
            </button>
            <button 
              onClick={() => {
                const element = document.querySelector('#projects');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-4 bg-yellow-500 text-white rounded-full font-semibold hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              View My Projects
            </button>
            <a 
              href="mailto:kesiah.cantila@outlook.com"
              className="px-8 py-4 bg-white/10 text-white rounded-full font-semibold border-2 border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              Get In Touch
            </a>
          </div>

          {/* Scroll Indicator */}
          <button 
            onClick={scrollToAbout}
            className="animate-bounce text-white/60 hover:text-white transition-colors duration-300"
          >
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;