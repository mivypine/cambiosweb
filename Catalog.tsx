import React, { useState } from 'react';
import { Filter, Search, Eye } from 'lucide-react';

const Catalog = () => {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'todos', name: 'Todos' },
    { id: 'bodas', name: 'Bodas' },
    { id: 'corporativo', name: 'Corporativo' },
    { id: 'social', name: 'Social' },
    { id: 'infantil', name: 'Infantil' }
  ];

  const catalogItems = [
    {
      id: 1,
      title: "Boda Jardín Romántica",
      category: "bodas",
      image: "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      description: "Ceremonia al aire libre con decoración floral elegante",
      includes: ["Coordinación completa", "Decoración floral", "Fotografía", "DJ"]
    },
    {
      id: 2,
      title: "Conferencia Empresarial",
      category: "corporativo",
      image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      description: "Evento corporativo con tecnología de vanguardia",
      includes: ["Audio y video", "Catering", "Registro", "Material promocional"]
    },
    {
      id: 3,
      title: "Quinceañera Temática",
      category: "social",
      image: "https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      description: "Celebración de 15 años con temática personalizada",
      includes: ["Decoración temática", "DJ", "Fotografía", "Pastel"]
    },
    {
      id: 4,
      title: "Cumpleaños Infantil",
      category: "infantil",
      image: "https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      description: "Fiesta infantil llena de diversión y colores",
      includes: ["Animación", "Decoración colorida", "Juegos", "Merienda"]
    },
    {
      id: 5,
      title: "Boda Clásica Elegante",
      category: "bodas",
      image: "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      description: "Ceremonia tradicional en salón de lujo",
      includes: ["Salón premium", "Catering gourmet", "Música en vivo", "Coordinación VIP"]
    },
    {
      id: 6,
      title: "Lanzamiento de Producto",
      category: "corporativo",
      image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      description: "Evento de lanzamiento con impacto mediático",
      includes: ["Escenografía", "Prensa", "Catering", "Protocolo VIP"]
    }
  ];

  const filteredItems = catalogItems.filter(item => {
    const categoryMatch = activeCategory === 'todos' || item.category === activeCategory;
    const searchMatch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return (
    <section id="catalogo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Catálogo de Eventos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Descubre nuestros paquetes diseñados para cada ocasión especial
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-pink-600 to-amber-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
            
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar eventos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <button className="w-full bg-white/90 backdrop-blur-sm text-gray-900 py-2 rounded-lg font-medium hover:bg-white transition-all duration-300 flex items-center justify-center gap-2">
                      <Eye size={16} />
                      Ver Detalles
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-end mb-3">
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
                    {categories.find(cat => cat.id === item.category)?.name}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {item.description}
                </p>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900 mb-2">Incluye:</p>
                  {item.includes.map((include, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-amber-500 rounded-full mr-3"></div>
                      {include}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Filter size={64} className="mx-auto" />
            </div>
            <p className="text-xl text-gray-600">No se encontraron eventos que coincidan con tu búsqueda</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Catalog;