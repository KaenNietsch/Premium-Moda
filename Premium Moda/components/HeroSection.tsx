'use client';

import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const slides = [
    {
      title: "Yeni Sezon Koleksiyonu",
      subtitle: "Tarzınızı Yansıtan Özel Tasarımlar",
      description: "En son moda trendlerini takip eden, yüksek kaliteli kumaşlardan üretilmiş özel koleksiyonumuz ile stilinizi tamamlayın.",
      image: "https://readdy.ai/api/search-image?query=elegant%20woman%20in%20luxury%20fashion%20boutique%20wearing%20designer%20dress%2C%20soft%20natural%20lighting%2C%20minimalist%20modern%20interior%20background%2C%20high-end%20fashion%20photography%20style%2C%20sophisticated%20atmosphere&width=800&height=600&seq=hero1&orientation=landscape"
    },
    {
      title: "Premium Tasarımcı Koleksiyonu",
      subtitle: "Lüks ve Zarafet Bir Arada",
      description: "Dünya çapında tanınan tasarımcıların imzasını taşıyan, sınırlı sayıda üretilmiş özel parçalar ile gardırobunuzu zenginleştirin.",
      image: "https://readdy.ai/api/search-image?query=luxury%20fashion%20designer%20clothing%20collection%20display%2C%20elegant%20mannequins%20in%20premium%20boutique%20setting%2C%20warm%20ambient%20lighting%2C%20sophisticated%20retail%20environment%2C%20high-end%20fashion%20showcase&width=800&height=600&seq=hero2&orientation=landscape"
    },
    {
      title: "Özel Dikim Hizmetleri",
      subtitle: "Size Özel Tasarım",
      description: "Ölçülerinize özel tasarlanan, el işçiliği ile hazırlanan benzersiz kıyafetler ile kendi tarzınızı yaratın.",
      image: "https://readdy.ai/api/search-image?query=professional%20fashion%20atelier%20with%20custom%20tailoring%2C%20elegant%20fabric%20samples%2C%20measuring%20tools%2C%20luxury%20boutique%20workshop%20interior%2C%20artisan%20craftsmanship%20atmosphere%2C%20high-quality%20fashion%20design%20studio&width=800&height=600&seq=hero3&orientation=landscape"
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section id="anasayfa" className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl">
                <div className={`transform transition-all duration-1000 delay-300 ${
                  isVisible && index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}>
                  <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <h2 className="text-xl md:text-2xl text-pink-300 mb-6 font-light">
                    {slide.subtitle}
                  </h2>
                  <p className="text-lg text-white/90 mb-8 leading-relaxed">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl whitespace-nowrap">
                      <i className="ri-shopping-bag-line mr-2"></i>
                      Koleksiyonu Keşfet
                    </button>
                    <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
                      <i className="ri-play-circle-line mr-2"></i>
                      Hikayemizi İzle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-pink-500 scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-8 right-8">
        <div className="flex space-x-4">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
            className="w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
          >
            <i className="ri-arrow-left-line text-xl"></i>
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            className="w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
          >
            <i className="ri-arrow-right-line text-xl"></i>
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 text-white/70 text-sm">
        <div className="flex items-center space-x-2">
          <i className="ri-camera-line"></i>
          <span>Koleksiyon {currentSlide + 1} / {slides.length}</span>
        </div>
      </div>
    </section>
  );
}