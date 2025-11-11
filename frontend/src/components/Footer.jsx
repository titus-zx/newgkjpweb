import React from 'react';
import { Facebook, Instagram, Youtube, Mail, Phone } from 'lucide-react';
import { churchData } from '../mockData';

export const Footer = ({ translations, currentLang }) => {
  const t = translations[currentLang];
  
  const quickLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.schedule, href: '#schedule' },
    { label: t.nav.ministries, href: '#ministries' },
    { label: t.nav.events, href: '#events' },
    { label: t.nav.contact, href: '#contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'Youtube' }
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                GKJ
              </div>
              <div>
                <h3 className="text-xl font-bold">{churchData.name}</h3>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-400 hover:text-amber-400 transition-colors duration-200 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">{t.contact.title}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">{churchData.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">{churchData.email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">{t.footer.followUs}</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-amber-600 transition-all duration-300 transform hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} {churchData.name}. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              {currentLang === 'id' ? 'Dibuat dengan' : 'Made with'} <span className="text-red-500">♥</span> {currentLang === 'id' ? 'untuk melayani Tuhan' : 'to serve the Lord'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};