'use client';

import { useState, useEffect } from 'react';

export default function FeaturedCollections() {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [hoveredCard, setHoveredCard] = useState(null);

  const collections = [
    {
      id: 1,
      title: "İlkbahar Koleksiyonu",
      subtitle: "Taze ve Canlı",
      description: "Baharın enerjisini yansıtan renkli ve rahat parçalar",
      itemCount: "24 Parça",
      price: "₺899 - ₺2.499",
      image: "https://readdy.ai/api/search-image?query=spring%20fashion%20collection%20elegant%20dresses%20and%20blouses%2C%20fresh%20pastel%20colors%2C%20natural%20lighting%2C%20boutique%20display%20with%20flowers%2C%20sophisticated%20spring%20wardrobe%20pieces%2C%20luxury%20fashion%20photography&width=400&height=500&seq=spring&orientation=portrait",
      badge: "Yeni"
    },
    {
      id: 2,
      title: "Evening Elegance",
      subtitle: "Gece Şıklığı",
      description: "Özel geceler için tasarlanmış zarif abiye koleksiyonu",
      itemCount: "18 Parça",
      price: "₺1.299 - ₺4.999",
      image: "https://readdy.ai/api/search-image?query=elegant%20evening%20wear%20collection%2C%20luxury%20evening%20dresses%20and%20gowns%2C%20sophisticated%20black%20and%20gold%20tones%2C%20premium%20boutique%20setting%2C%20glamorous%20fashion%20photography%2C%20high-end%20formal%20attire&width=400&height=500&seq=evening&orientation=portrait",
      badge: "Premium"
    },
    {
      id: 3,
      title: "Business Chic",
      subtitle: "İş Dünyası Şıklığı",
      description: "Modern iş kadını için tasarlanmış profesyonel parçalar",
      itemCount: "32 Parça",
      price: "₺699 - ₺1.899",
      image: "https://readdy.ai/api/search-image?query=professional%20business%20women%20fashion%20collection%2C%20elegant%20blazers%20and%20pants%20suits%2C%20modern%20office%20attire%2C%20clean%20minimalist%20background%2C%20sophisticated%20business%20wardrobe%2C%20luxury%20professional%20clothing&width=400&height=500&seq=business&orientation=portrait",
      badge: "Popüler"
    },
    {
      id: 4,
      title: "Weekend Casual",
      subtitle: "Hafta Sonu Rahatlığı",
      description: "Günlük şıklık için rahat ve modern parçalar",
      itemCount: "28 Parça",
      price: "₺399 - ₺1.299",
      image: "https://readdy.ai/api/search-image?query=casual%20weekend%20fashion%20collection%2C%20comfortable%20yet%20stylish%20clothing%2C%20jeans%20and%20casual%20tops%2C%20relaxed%20boutique%20atmosphere%2C%20modern%20casual%20wear%20display%2C%20lifestyle%20fashion%20photography&width=400&height=500&seq=casual&orientation=portrait",
      badge: "Trend"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.2 }
    );

    collections.forEach((_, index) => {
      const element = document.getElementById(`collection-${index}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [collections]);

  return (
    <section id="koleksiyonlar" className="py-20 bg-gradient-to-b from-white to-pink-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Özel Koleksiyonlarımız
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Her sezon özenle hazırlanan, farklı tarzları yansıtan koleksiyonlarımız ile 
              gardırobunuzda aradığınız o özel parçayı bulun.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <div
              key={collection.id}
              id={`collection-${index}`}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform ${
                visibleCards.has(`collection-${index}`) 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              } ${hoveredCard === collection.id ? 'scale-105 z-10' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredCard(collection.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    collection.badge === 'Yeni' ? 'bg-green-500 text-white' :
                    collection.badge === 'Premium' ? 'bg-purple-500 text-white' :
                    collection.badge === 'Popüler' ? 'bg-red-500 text-white' :
                    'bg-blue-500 text-white'
                  } animate-pulse`}>
                    {collection.badge}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="w-full bg-white text-gray-800 py-3 rounded-lg font-semibold hover:bg-pink-600 hover:text-white transition-all duration-300 whitespace-nowrap">
                    <i className="ri-eye-line mr-2"></i>
                    Koleksiyonu Görüntüle
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-pink-600 transition-colors duration-300">
                    {collection.title}
                  </h3>
                  <p className="text-pink-600 font-medium">{collection.subtitle}</p>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {collection.description}
                </p>

                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-handbag-line mr-1"></i>
                    <span>{collection.itemCount}</span>
                  </div>
                  <div className="text-sm font-semibold text-gray-700">
                    {collection.price}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-pink-600 text-white py-2 rounded-lg font-medium hover:bg-pink-700 transition-colors duration-300 whitespace-nowrap">
                    <i className="ri-shopping-cart-line mr-1"></i>
                    Keşfet
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center border border-pink-600 text-pink-600 rounded-lg hover:bg-pink-600 hover:text-white transition-all duration-300">
                    <i className="ri-heart-line"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
            <i className="ri-grid-line mr-2"></i>
            Tüm Koleksiyonları Görüntüle
          </button>
        </div>
      </div>
    </section>
  );
}