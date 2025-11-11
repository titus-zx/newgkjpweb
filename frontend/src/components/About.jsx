import React from 'react';
import { Card } from './ui/card';
import { Target, Heart } from 'lucide-react';
import { churchData } from '../mockData';

export const About = ({ translations, currentLang }) => {
  const t = translations[currentLang].about;
  const about = churchData.about;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-800 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-in slide-in-from-left duration-700">
            <p className="text-lg text-gray-700 leading-relaxed">
              {about.description}
            </p>
            
            <Card className="p-6 border-l-4 border-amber-600 bg-amber-50/50 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t.vision}</h3>
                  <p className="text-gray-700">{about.vision}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-orange-600 bg-orange-50/50 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t.mission}</h3>
                  <ul className="space-y-2">
                    {about.mission.map((item, index) => (
                      <li key={index} className="text-gray-700 flex items-start gap-2">
                        <span className="text-orange-600 font-bold mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          <div className="animate-in slide-in-from-right duration-700">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src={about.image}
                alt="GKJ Pamulang Community"
                className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};