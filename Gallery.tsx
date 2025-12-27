import React from 'react';
import { ExternalLink } from 'lucide-react';

const Gallery = () => {
  const galleryImages = [
    {
      id: 1,
      src: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      title: "Boda Elegante en Jardín",
      category: "Bodas"
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      title: "Conferencia Corporativa",
      category: "Corporativo"
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      title: "Celebración de Quinceañera",
      category: "Social"
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      title: "Cena de Gala",
      category: "Premium"
    },
    {
      id: 5,
      src: "https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      title: "Evento de Lanzamiento",
      category: "Corporativo"
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      title: "Boda en Playa",
      category: "Bodas"
    }
  ];

  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Galería de Eventos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Cada imagen cuenta una historia única. Descubre algunos de nuestros eventos más memorables
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={image.id} 
              className={`relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                index % 7 === 0 || index % 7 === 3 ? 'md:row-span-2' : ''
              }`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    index % 7 === 0 || index % 7 === 3 ? 'h-96 md:h-[500px]' : 'h-64'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-3 py-1 bg-pink-600 text-white rounded-full text-sm font-medium mb-3">
                      {image.category}
                    </span>
                    <h3 className="text-white text-xl font-bold mb-3">
                      {image.title}
                    </h3>
                    <button className="flex items-center gap-2 text-white hover:text-pink-300 transition-colors duration-200">
                      <ExternalLink size={16} />
                      Ver más detalles
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-pink-600 to-amber-500 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Ver Galería Completa
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;