import React from 'react';
import { Button } from './ui/button';
import { ChevronDown } from 'lucide-react';

export const Hero = ({ translations, currentLang }) => {
  const t = translations[currentLang].hero;

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContent = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50 via-white to-white z-0"></div>
      
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-300 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold mb-4 animate-in fade-in duration-500">
            Gereja Kristen Jawa Pamulang
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '100ms' }}>
            {t.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '200ms' }}>
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '300ms' }}>
            <Button 
              onClick={scrollToContact}
              size="lg" 
              className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-6 text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              {t.cta}
            </Button>
            <Button 
              onClick={scrollToContent}
              size="lg" 
              variant="outline" 
              className="px-8 py-6 text-lg border-2 border-amber-700 text-amber-700 hover:bg-amber-50 transition-all duration-300"
            >
              {currentLang === 'id' ? 'Pelajari Lebih Lanjut' : 'Learn More'}
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-amber-700" />
        </div>
      </div>
    </section>
  );
};