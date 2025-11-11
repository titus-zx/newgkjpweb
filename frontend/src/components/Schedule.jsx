import React from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/card';
import { Church, Users, Sparkles, Clock } from 'lucide-react';
import { churchData } from '../mockData';

export const Schedule = ({ translations, currentLang }) => {
  const t = translations[currentLang].schedule;
  const schedules = churchData.schedules;

  const iconMap = {
    church: Church,
    users: Users,
    sparkles: Sparkles
  };

  return (
    <section id="schedule" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-800 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {schedules.map((schedule, index) => {
            const Icon = iconMap[schedule.icon];
            return (
              <Card 
                key={schedule.id} 
                className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-amber-600 bg-white animate-in fade-in slide-in-from-bottom duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-center text-2xl text-gray-900">{schedule.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-3">
                  <p className="text-gray-600">{schedule.description}</p>
                  <div className="flex items-center justify-center gap-2 text-amber-700 font-semibold pt-2">
                    <Clock className="w-5 h-5" />
                    <span>{schedule.time}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};