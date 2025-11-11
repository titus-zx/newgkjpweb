import React, { useState } from 'react';
import { X } from 'lucide-react';
import { churchData } from '../mockData';

export const Gallery = ({ translations, currentLang }) => {
  const t = translations[currentLang].gallery;
  const gallery = churchData.gallery;
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('Semua');

  const categories = ['Semua', ...new Set(gallery.map(item => item.category))];

  const filteredGallery = filter === 'Semua' 
    ? gallery 
    : gallery.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-800 mx-auto mt-4"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-amber-700 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-amber-100 hover:text-amber-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredGallery.map((item, index) => (
            <div
              key={item.id}
              className="relative group overflow-hidden rounded-lg cursor-pointer aspect-square animate-in fade-in zoom-in duration-500"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 w-full">
                  <p className="text-white font-semibold">{item.title}</p>
                  <p className="text-amber-300 text-sm">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-gray-900" />
          </button>
          <div className="max-w-5xl max-h-[90vh] animate-in zoom-in duration-300">
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <p className="text-white text-xl font-semibold">{selectedImage.title}</p>
              <p className="text-amber-300">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};