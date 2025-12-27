import React from 'react';
import { ArrowDown, Star } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-pink-900/30"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="flex items-center justify-center mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 text-amber-400 fill-current" />
          ))}
        </div>
        
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Creamos Momentos
          <span className="block bg-gradient-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent">
            Inolvidables
          </span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-white/90 mb-8 leading-relaxed">
          Organizamos eventos únicos que superan todas tus expectativas. 
          Desde bodas de ensueño hasta celebraciones corporativas de alto nivel.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => scrollToSection('presupuesto')}
            className="px-8 py-4 bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Solicita tu Presupuesto
          </button>
          <button 
            onClick={() => scrollToSection('catalogo')}
            className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full border-2 border-white/30 hover:bg-white/30 transition-all duration-300"
          >
            Ver Nuestros Servicios
          </button>
        </div>
        
        <div className="mt-16 animate-bounce">
          <button 
            onClick={() => scrollToSection('servicios')}
            className="text-white/70 hover:text-white transition-colors duration-300"
          >
            <ArrowDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;