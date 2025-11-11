import React from 'react';
import { Card, CardHeader, CardContent } from './ui/card';
import { Calendar, Clock, Tag } from 'lucide-react';
import { churchData } from '../mockData';

export const Events = ({ translations, currentLang }) => {
  const t = translations[currentLang].events;
  const events = churchData.events;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (currentLang === 'id') {
      return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-800 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {events.map((event, index) => (
            <Card 
              key={event.id} 
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-amber-600 text-white text-sm font-semibold rounded-full">
                    {event.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-amber-700 transition-colors duration-200">
                  {event.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{event.description}</p>
                <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-4 h-4 text-amber-600" />
                    <span className="text-sm">{formatDate(event.date)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};