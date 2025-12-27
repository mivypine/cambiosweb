import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-amber-500 bg-clip-text text-transparent">
              VY Eventos Planners
            </h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Inicio
            </button>
            <button onClick={() => scrollToSection('servicios')} className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Servicios
            </button>
            <button onClick={() => scrollToSection('catalogo')} className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Catálogo
            </button>
            <button onClick={() => scrollToSection('galeria')} className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Galería
            </button>
            <button onClick={() => scrollToSection('presupuesto')} className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Presupuesto
            </button>
            <button onClick={() => scrollToSection('contacto')} className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Contacto
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+123456789" className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
              <Phone size={20} />
            </a>
            <a href="mailto:info@vyeventos.com" className="text-gray-600 hover:text-pink-600 transition-colors duration-200">
              <Mail size={20} />
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-pink-600"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button onClick={() => scrollToSection('inicio')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              Inicio
            </button>
            <button onClick={() => scrollToSection('servicios')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              Servicios
            </button>
            <button onClick={() => scrollToSection('catalogo')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              Catálogo
            </button>
            <button onClick={() => scrollToSection('galeria')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              Galería
            </button>
            <button onClick={() => scrollToSection('presupuesto')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              Presupuesto
            </button>
            <button onClick={() => scrollToSection('contacto')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md">
              Contacto
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;