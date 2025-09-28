'use client';

import { useState, useEffect } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('hikaye');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('about-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: "15+", label: "Yıl Deneyim", icon: "ri-time-line" },
    { number: "5000+", label: "Mutlu Müşteri", icon: "ri-user-heart-line" },
    { number: "150+", label: "Tasarımcı Marka", icon: "ri-shirt-line" },
    { number: "98%", label: "Memnuniyet Oranı", icon: "ri-heart-line" }
  ];

  const team = [
    {
      name: "Ayşe Kaya",
      role: "Kurucu & Kreatif Direktör",
      image: "https://readdy.ai/api/search-image?query=professional%20fashion%20designer%20woman%20portrait%2C%20elegant%20business%20attire%2C%20confident%20smile%2C%20studio%20photography%2C%20clean%20background%2C%20luxury%20fashion%20industry%20professional%2C%20sophisticated%20styling&width=200&height=250&seq=team1&orientation=portrait",
      description: "15 yıllık moda deneyimi ile markanın vizyonunu belirliyorum."
    },
    {
      name: "Mehmet Özkan",
      role: "Stil Danışmanı",
      image: "https://readdy.ai/api/search-image?query=professional%20male%20fashion%20stylist%20portrait%2C%20modern%20business%20attire%2C%20confident%20expression%2C%20studio%20photography%2C%20clean%20background%2C%20fashion%20industry%20professional%2C%20sophisticated%20styling&width=200&height=250&seq=team2&orientation=portrait",
      description: "Müşterilerimizin kişisel stillerini keşfetmelerine yardımcı oluyorum."
    },
    {
      name: "Elif Demir",
      role: "Ürün Geliştirme Uzmanı",
      image: "https://readdy.ai/api/search-image?query=professional%20fashion%20product%20developer%20woman%20portrait%2C%20elegant%20business%20attire%2C%20warm%20smile%2C%20studio%20photography%2C%20clean%20background%2C%20luxury%20fashion%20industry%20expert%2C%20sophisticated%20styling&width=200&height=250&seq=team3&orientation=portrait",
      description: "En kaliteli kumaş ve malzemeleri seçerek koleksiyonları oluşturuyorum."
    }
  ];

  const tabs = [
    { id: 'hikaye', label: 'Hikayemiz', icon: 'ri-book-line' },
    { id: 'misyon', label: 'Misyonumuz', icon: 'ri-target-line' },
    { id: 'degerler', label: 'Değerlerimiz', icon: 'ri-heart-line' }
  ];

  return (
    <section id="hakkımızda" className="py-20 bg-gradient-to-b from-pink-50/30 to-white">
      <div className="container mx-auto px-4" id="about-section">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Premium Moda Hikayemiz
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            2008 yılından bu yana, kadınların kendilerini özel ve güzel hissetmelerini sağlayan 
            benzersiz moda deneyimleri sunuyoruz.
          </p>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 transition-all duration-1000 delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 flex items-center justify-center bg-pink-100 rounded-full mx-auto mb-4">
                <i className={`${stat.icon} text-2xl text-pink-600`}></i>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className={`bg-white rounded-3xl shadow-xl overflow-hidden mb-16 transition-all duration-1000 delay-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <div className="flex space-x-1 mb-8 bg-gray-100 rounded-full p-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center py-3 px-4 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-pink-600 text-white shadow-lg'
                        : 'text-gray-600 hover:text-pink-600'
                    }`}
                  >
                    <i className={`${tab.icon} mr-2`}></i>
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="transition-all duration-500">
                {activeTab === 'hikaye' && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Nasıl Başladık?</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      Premium Moda, 2008 yılında küçük bir atölyede başlayan tutkulu bir yolculuğun sonucu. 
                      Kurucumuz Ayşe Kaya'nın "Her kadın kendini özel hissetmeyi hak ediyor" vizyonuyla 
                      yola çıktık.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Bugün 15 yılı aşkın deneyimimizle, binlerce mutlu müşterimize hizmet vermenin 
                      gururunu yaşıyoruz. Her parça özenle seçiliyor, her tasarım müşterilerimizin 
                      benzersizliğini yansıtıyor.
                    </p>
                  </div>
                )}
                
                {activeTab === 'misyon' && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Amacımız</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      Modern kadının değişen yaşam tarzına uygun, kaliteli ve özgün moda parçaları 
                      sunarak her müşterimizin kendi tarzını bulmasına yardımcı olmak.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <i className="ri-check-line text-pink-600 mt-1 mr-3"></i>
                        <span className="text-gray-600">Sürdürülebilir ve etik moda anlayışı</span>
                      </li>
                      <li className="flex items-start">
                        <i className="ri-check-line text-pink-600 mt-1 mr-3"></i>
                        <span className="text-gray-600">Kişisel stil danışmanlığı hizmeti</span>
                      </li>
                      <li className="flex items-start">
                        <i className="ri-check-line text-pink-600 mt-1 mr-3"></i>
                        <span className="text-gray-600">Yüksek kalite standartları</span>
                      </li>
                    </ul>
                  </div>
                )}

                {activeTab === 'degerler' && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Temel Değerlerimiz</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="w-12 h-12 flex items-center justify-center bg-pink-100 rounded-full mr-4">
                          <i className="ri-heart-line text-pink-600"></i>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">Müşteri Odaklılık</h4>
                          <p className="text-gray-600 text-sm">Her kararımızı müşterilerimizin memnuniyeti düşünerek alıyoruz.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full mr-4">
                          <i className="ri-leaf-line text-green-600"></i>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">Sürdürülebilirlik</h4>
                          <p className="text-gray-600 text-sm">Çevre dostu üretim süreçleri ve malzemeler kullanıyoruz.</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full mr-4">
                          <i className="ri-award-line text-purple-600"></i>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">Kalite</h4>
                          <p className="text-gray-600 text-sm">Her ürünümüz titizlikle seçilmiş, en kaliteli malzemelerden üretiliyor.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=luxury%20fashion%20boutique%20interior%20elegant%20clothing%20store%2C%20sophisticated%20retail%20environment%2C%20warm%20ambient%20lighting%2C%20premium%20fashion%20displays%2C%20modern%20minimalist%20design%2C%20high-end%20shopping%20experience&width=600&height=500&seq=boutique&orientation=landscape"
                alt="Mağaza İçi"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-700 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Uzman Ekibimiz</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover object-top group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h4>
                  <p className="text-pink-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}