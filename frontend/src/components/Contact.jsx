import React from 'react';
import { Card, CardHeader, CardContent } from './ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { churchData } from '../mockData';

export const Contact = ({ translations, currentLang }) => {
  const t = translations[currentLang].contact;

  const contactInfo = [
    {
      icon: Phone,
      label: t.phone,
      value: churchData.phone,
      color: 'bg-blue-600'
    },
    {
      icon: Mail,
      label: t.email,
      value: churchData.email,
      color: 'bg-green-600'
    },
    {
      icon: MapPin,
      label: t.address,
      value: churchData.address,
      color: 'bg-red-600'
    },
    {
      icon: Clock,
      label: t.office,
      value: churchData.officeHours,
      color: 'bg-purple-600'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-800 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-in fade-in slide-in-from-bottom duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${info.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{info.label}</h3>
                      <p className="text-gray-700 leading-relaxed">{info.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '400ms' }}>
          <Card className="overflow-hidden shadow-2xl">
            <div className="relative h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.2436!2d106.7398!3d-6.3422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjAnMzEuOSJTIDEwNsKwNDQnMjMuMyJF!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GKJ Pamulang Location"
              ></iframe>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};