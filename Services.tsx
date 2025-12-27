import React from 'react';
import { Heart, Building2, Gift, Users, Star, Calendar } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Bodas de Ensueño",
      description: "Creamos el día más especial de tu vida con cada detalle perfectamente planeado.",
      features: ["Coordinación completa", "Decoración personalizada", "Fotografía profesional"]
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Eventos Corporativos",
      description: "Conferencias, lanzamientos y celebraciones empresariales de alto impacto.",
      features: ["Gestión logística", "Tecnología audiovisual", "Catering premium"]
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Celebraciones Privadas",
      description: "Cumpleaños, aniversarios y fiestas familiares llenas de alegría.",
      features: ["Temática personalizada", "Entretenimiento", "Organización integral"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Eventos Sociales",
      description: "Graduaciones, quinceañeras y eventos comunitarios memorables.",
      features: ["Protocolo social", "Coordinación musical", "Servicios completos"]
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Eventos Premium",
      description: "Experiencias de lujo exclusivas para ocasiones extraordinarias.",
      features: ["Servicio VIP", "Locaciones exclusivas", "Atención personalizada"]
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Planificación Integral",
      description: "Desde la conceptualización hasta la ejecución, nos encargamos de todo.",
      features: ["Asesoría completa", "Cronograma detallado", "Seguimiento total"]
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ofrecemos una gama completa de servicios para hacer de tu evento una experiencia única e inolvidable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 group">
              <div className="text-pink-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-amber-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;