import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contacto" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent mb-6">
              VY Eventos Planners
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Creamos momentos inolvidables con pasión, creatividad y atención excepcional al detalle. 
              Tu evento soñado es nuestra especialidad.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-200">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-200">
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('inicio')} className="text-gray-300 hover:text-pink-400 transition-colors duration-200">
                  Inicio
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('servicios')} className="text-gray-300 hover:text-pink-400 transition-colors duration-200">
                  Servicios
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('catalogo')} className="text-gray-300 hover:text-pink-400 transition-colors duration-200">
                  Catálogo
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('galeria')} className="text-gray-300 hover:text-pink-400 transition-colors duration-200">
                  Galería
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('presupuesto')} className="text-gray-300 hover:text-pink-400 transition-colors duration-200">
                  Presupuesto
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Servicios</h4>
            <ul className="space-y-3 text-gray-300">
              <li>Bodas de Ensueño</li>
              <li>Eventos Corporativos</li>
              <li>Celebraciones Privadas</li>
              <li>Eventos Sociales</li>
              <li>Quinceañeras</li>
              <li>Planificación Integral</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone size={20} className="text-pink-400 mr-3 flex-shrink-0" />
                <span className="text-gray-300">1121700080</span>
              </div>
              <div className="flex items-center">
                <Mail size={20} className="text-pink-400 mr-3 flex-shrink-0" />
                <span className="text-gray-300">info@vyeventos.com</span>
              </div>
              <div className="flex items-start">
                <MapPin size={20} className="text-pink-400 mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  Guillermo Enrique Hudson
                </span>
              </div>
            </div>

            <div className="mt-8">
              <h5 className="text-sm font-semibold mb-3 text-gray-400">HORARIOS DE ATENCIÓN</h5>
              <div className="text-gray-300 text-sm space-y-1">
                <p>Lunes - Viernes: 9:00 AM - 7:00 PM</p>
                <p>Sábados: 10:00 AM - 4:00 PM</p>
                <p>Domingos: Citas por solicitud</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-sm">
              © 2025 VY Eventos Planners. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0 flex items-center">
              Hecho con <Heart size={16} className="text-pink-400 mx-1 fill-current" /> para crear momentos especiales
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;