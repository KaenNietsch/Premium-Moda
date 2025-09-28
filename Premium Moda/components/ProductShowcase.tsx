
'use client';

import { useState, useEffect } from 'react';

export default function ProductShowcase() {
  const [activeFilter, setActiveFilter] = useState('Tümü');
  const [visibleProducts, setVisibleProducts] = useState(new Set());
  const [favorites, setFavorites] = useState(new Set());
  const [cartItems, setCartItems] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  const filters = ['Tümü', 'Elbiseler', 'Bluzlar', 'Pantolonlar', 'Ceketler', 'Aksesuarlar'];

  const products = [
    {
      id: 1,
      name: "Zarif Midi Elbise",
      category: "Elbiseler",
      price: 1299,
      originalPrice: 1699,
      discount: 24,
      image: "https://readdy.ai/api/search-image?query=elegant%20midi%20dress%20on%20professional%20model%2C%20studio%20lighting%2C%20clean%20white%20background%2C%20high-end%20fashion%20photography%2C%20sophisticated%20womens%20clothing%2C%20luxury%20boutique%20style&width=300&height=400&seq=dress1&orientation=portrait",
      colors: ["#FF6B9D", "#4ECDC4", "#45B7D1"],
      sizes: ["XS", "S", "M", "L", "XL"],
      rating: 4.8,
      reviews: 24,
      badge: "İndirim",
      description: "Yüksek kaliteli kumaştan üretilen zarif midi elbise. Özel günler ve iş toplantıları için ideal. Rahat kesimi ile gün boyu konfor sağlar.",
      features: ["Premium kumaş", "Rahat kesim", "Özel günlere uygun", "Kolay bakım"]
    },
    {
      id: 2,
      name: "Premium İpek Bluz",
      category: "Bluzlar",
      price: 899,
      originalPrice: null,
      discount: 0,
      image: "https://readdy.ai/api/search-image?query=premium%20silk%20blouse%20elegant%20womens%20top%2C%20professional%20fashion%20photography%2C%20clean%20background%2C%20luxury%20fabric%20texture%2C%20sophisticated%20business%20attire%2C%20high-quality%20clothing&width=300&height=400&seq=blouse1&orientation=portrait",
      colors: ["#FFFFFF", "#000000", "#8B4513"],
      sizes: ["S", "M", "L", "XL"],
      rating: 4.9,
      reviews: 18,
      badge: "Yeni",
      description: "100% ipek kumaştan üretilen premium bluz. İş hayatından sosyal etkinliklere kadar her ortamda şıklığınızı tamamlar.",
      features: ["100% İpek", "Nefes alabilir", "Şık tasarım", "Çok amaçlı"]
    },
    {
      id: 3,
      name: "Yüksek Bel Pantolon",
      category: "Pantolonlar",
      price: 799,
      originalPrice: 999,
      discount: 20,
      image: "https://readdy.ai/api/search-image?query=high%20waist%20elegant%20pants%20womens%20trousers%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20professional%20styling%2C%20luxury%20womens%20clothing%2C%20sophisticated%20business%20wear&width=300&height=400&seq=pants1&orientation=portrait",
      colors: ["#000000", "#8B4513", "#4682B4"],
      sizes: ["XS", "S", "M", "L"],
      rating: 4.7,
      reviews: 32,
      badge: "Popüler",
      description: "Yüksek bel tasarımı ile vücut hatlarını mükemmel şekilde saran pantolon. Modern kadının vazgeçilmezi.",
      features: ["Yüksek bel", "Şekillendirici", "Esnek kumaş", "Modern kesim"]
    },
    {
      id: 4,
      name: "Klasik Blazer Ceket",
      category: "Ceketler",
      price: 1599,
      originalPrice: null,
      discount: 0,
      image: "https://readdy.ai/api/search-image?query=classic%20blazer%20jacket%20womens%20formal%20wear%2C%20elegant%20business%20attire%2C%20professional%20fashion%20photography%2C%20clean%20studio%20background%2C%20luxury%20clothing%2C%20sophisticated%20office%20wear&width=300&height=400&seq=blazer1&orientation=portrait",
      colors: ["#000000", "#4682B4", "#8B4513"],
      sizes: ["S", "M", "L", "XL"],
      rating: 4.6,
      reviews: 15,
      badge: "Klasik",
      description: "Zamansız elegansın simgesi klasik blazer ceket. İş gardırobunuzun vazgeçilmez parçası.",
      features: ["Klasik kesim", "Kaliteli astar", "Düğme detayları", "Profesyonel görünüm"]
    },
    {
      id: 5,
      name: "Bohemian Maxi Elbise",
      category: "Elbiseler",
      price: 1099,
      originalPrice: 1399,
      discount: 21,
      image: "https://readdy.ai/api/search-image?query=bohemian%20maxi%20dress%20flowing%20elegant%20womens%20dress%2C%20natural%20fabrics%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20luxury%20boho%20style%20clothing%2C%20sophisticated%20casual%20wear&width=300&height=400&seq=dress2&orientation=portrait",
      colors: ["#FF6B9D", "#32CD32", "#FF8C00"],
      sizes: ["XS", "S", "M", "L", "XL"],
      rating: 4.8,
      reviews: 28,
      badge: "Trend",
      description: "Bohemian tarzının özgürlüğünü yansıtan maxi elbise. Doğal kumaşları ve akışkan silueti ile dikkat çeker.",
      features: ["Doğal kumaş", "Akışkan tasarım", "Bohemian stil", "Rahat kullanım"]
    },
    {
      id: 6,
      name: "Lüks Deri Çanta",
      category: "Aksesuarlar",
      price: 2299,
      originalPrice: null,
      discount: 0,
      image: "https://readdy.ai/api/search-image?query=luxury%20leather%20handbag%20premium%20womens%20accessory%2C%20elegant%20design%2C%20studio%20lighting%2C%20clean%20background%2C%20high-end%20fashion%20photography%2C%20sophisticated%20leather%20goods%2C%20boutique%20style&width=300&height=400&seq=bag1&orientation=portrait",
      colors: ["#8B4513", "#000000", "#B8860B"],
      sizes: ["Tek Boyut"],
      rating: 4.9,
      reviews: 41,
      badge: "Lüks",
      description: "İtalyan derisinden el yapımı lüks çanta. Şıklığın ve kalitenin mükemmel buluşması.",
      features: ["İtalyan deri", "El yapımı", "Çoklu bölme", "Uzun ömürlü"]
    },
    {
      id: 7,
      name: "Casual Crop Bluz",
      category: "Bluzlar",
      price: 599,
      originalPrice: 799,
      discount: 25,
      image: "https://readdy.ai/api/search-image?query=casual%20crop%20top%20blouse%20womens%20casual%20wear%2C%20comfortable%20fabric%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20modern%20casual%20clothing%2C%20sophisticated%20everyday%20style&width=300&height=400&seq=blouse2&orientation=portrait",
      colors: ["#FFFFFF", "#FF6B9D", "#87CEEB"],
      sizes: ["XS", "S", "M", "L"],
      rating: 4.5,
      reviews: 19,
      badge: "Casual",
      description: "Günlük kullanım için mükemmel casual crop bluz. Yaz aylarının vazgeçilmez parçası.",
      features: ["Rahat kesim", "Yaz koleksiyonu", "Günlük stil", "Yumuşak kumaş"]
    },
    {
      id: 8,
      name: "Wide Leg Pantolon",
      category: "Pantolonlar",
      price: 899,
      originalPrice: null,
      discount: 0,
      image: "https://readdy.ai/api/search-image?query=wide%20leg%20pants%20womens%20comfortable%20trousers%2C%20elegant%20flowing%20design%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20modern%20luxury%20clothing%2C%20sophisticated%20casual%20wear&width=300&height=400&seq=pants2&orientation=portrait",
      colors: ["#000000", "#4682B4", "#8FBC8F"],
      sizes: ["S", "M", "L", "XL"],
      rating: 4.7,
      reviews: 22,
      badge: "Rahat",
      description: "Geniş paça tasarımı ile maksimum konfor sunan pantolon. Modern ve şık görünüm garantili.",
      features: ["Geniş paça", "Rahat fit", "Modern tasarım", "Çok kombinli"]
    }
  ];

  const filteredProducts = activeFilter === 'Tümü' 
    ? products 
    : products.filter(product => product.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleProducts((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    filteredProducts.forEach((product) => {
      const element = document.getElementById(`product-${product.id}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [filteredProducts]);

  const toggleFavorite = (product) => {
    const isCurrentlyFavorite = favorites.has(product.id);
    
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (isCurrentlyFavorite) {
        newFavorites.delete(product.id);
      } else {
        newFavorites.add(product.id);
      }
      return newFavorites;
    });
    
    // Header'a favori değişikliğini bildir
    const event = new CustomEvent('favoriteToggled', {
      detail: { 
        product,
        action: isCurrentlyFavorite ? 'remove' : 'add'
      }
    });
    window.dispatchEvent(event);

    // Başarı mesajı
    const message = isCurrentlyFavorite ? 'Favorilerden çıkarıldı!' : 'Favorilere eklendi!';
    const icon = isCurrentlyFavorite ? 'ri-heart-line' : 'ri-heart-fill';
    const bgColor = isCurrentlyFavorite ? 'bg-red-500' : 'bg-pink-500';
    
    const successMessage = document.createElement('div');
    successMessage.className = `fixed top-20 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-down`;
    successMessage.innerHTML = `
      <div class="flex items-center">
        <i class="${icon} mr-2"></i>
        <span>${product.name} ${message}</span>
      </div>
    `;
    document.body.appendChild(successMessage);
    setTimeout(() => {
      if (document.body.contains(successMessage)) {
        document.body.removeChild(successMessage);
      }
    }, 3000);
  };

  const addToCart = (product, size = '', color = '') => {
    const productToAdd = {
      ...product,
      selectedSize: size || product.sizes[0],
      selectedColor: color || product.colors[0]
    };

    setCartItems(prev => {
      const existingItem = prev.find(item => 
        item.id === product.id && 
        item.selectedSize === productToAdd.selectedSize && 
        item.selectedColor === productToAdd.selectedColor
      );
      
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id && 
          item.selectedSize === productToAdd.selectedSize && 
          item.selectedColor === productToAdd.selectedColor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...productToAdd, quantity: 1 }];
    });

    // Header'a sepet değişikliğini bildir
    const event = new CustomEvent('itemAddedToCart', {
      detail: { product: productToAdd }
    });
    window.dispatchEvent(event);

    // Başarı mesajı
    const successMessage = document.createElement('div');
    successMessage.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-down';
    successMessage.innerHTML = `
      <div class="flex items-center">
        <i class="ri-check-line mr-2"></i>
        <span>${product.name} sepete eklendi!</span>
      </div>
    `;
    document.body.appendChild(successMessage);
    setTimeout(() => {
      if (document.body.contains(successMessage)) {
        document.body.removeChild(successMessage);
      }
    }, 3000);
  };

  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0]);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
    setSelectedSize('');
    setSelectedColor('');
  };

  const addToCartFromQuickView = () => {
    if (quickViewProduct) {
      addToCart(quickViewProduct, selectedSize, selectedColor);
      closeQuickView();
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Öne Çıkan Ürünler
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            En yeni ve en popüler parçalarımız arasından seçim yapın. 
            Her biri özenle seçilmiş, yüksek kaliteli malzemelerden üretilmiştir.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${
                activeFilter === filter
                  ? 'bg-pink-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-pink-100 hover:text-pink-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              id={`product-${product.id}`}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform ${
                visibleProducts.has(`product-${product.id}`) 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                
                {product.discount > 0 && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold animate-pulse">
                      %{product.discount} İndirim
                    </span>
                  </div>
                )}

                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    product.badge === 'Yeni' ? 'bg-green-500 text-white' :
                    product.badge === 'Lüks' ? 'bg-purple-500 text-white' :
                    product.badge === 'Popüler' ? 'bg-blue-500 text-white' :
                    product.badge === 'Trend' ? 'bg-orange-500 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {product.badge}
                  </span>
                </div>

                <button
                  onClick={() => toggleFavorite(product)}
                  className="absolute top-12 right-3 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                >
                  <i className={`${favorites.has(product.id) ? 'ri-heart-fill text-red-500' : 'ri-heart-line text-gray-600'} text-lg`}></i>
                </button>

                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-white text-gray-800 py-2.5 rounded-lg font-semibold hover:bg-pink-600 hover:text-white transition-all duration-300 whitespace-nowrap text-sm shadow-lg"
                    >
                      <i className="ri-shopping-cart-line mr-1"></i>
                      Sepete Ekle
                    </button>
                    <button 
                      onClick={() => openQuickView(product)}
                      className="w-10 h-10 flex items-center justify-center bg-white text-gray-800 rounded-lg hover:bg-pink-600 hover:text-white transition-all duration-300 shadow-lg"
                    >
                      <i className="ri-eye-line"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors duration-300">
                  {product.name}
                </h3>

                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`ri-star-${i < Math.floor(product.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">({product.reviews})</span>
                </div>

                <div className="flex items-center mb-4">
                  <span className="text-xl font-bold text-pink-600">₺{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through ml-2">₺{product.originalPrice.toLocaleString()}</span>
                  )}
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Renkler:</span>
                  </div>
                  <div className="flex space-x-2">
                    {product.colors.slice(0, 3).map((color, i) => (
                      <button
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-gray-200 cursor-pointer hover:scale-110 transition-transform duration-200 shadow-sm"
                        style={{ backgroundColor: color }}
                        title={`Renk ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-sm text-gray-600">Bedenler: </span>
                  <span className="text-sm font-medium">{product.sizes.join(', ')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => {
              const loadingMessage = document.createElement('div');
              loadingMessage.className = 'fixed top-20 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-down';
              loadingMessage.innerHTML = `
                <div class="flex items-center">
                  <i class="ri-loader-4-line animate-spin mr-2"></i>
                  <span>Daha fazla ürün yükleniyor...</span>
                </div>
              `;
              document.body.appendChild(loadingMessage);
              setTimeout(() => {
                if (document.body.contains(loadingMessage)) {
                  document.body.removeChild(loadingMessage);
                }
              }, 2000);
            }}
            className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
          >
            <i className="ri-more-line mr-2"></i>
            Daha Fazla Ürün Görüntüle
          </button>
        </div>
      </div>

      {quickViewProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in">
            <div className="relative p-6">
              <button
                onClick={closeQuickView}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <i className="ri-close-line"></i>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="w-full h-96 object-cover rounded-lg"
                  />
                  <div className="flex space-x-2">
                    {[1, 2, 3].map((i) => (
                      <img
                        key={i}
                        src={quickViewProduct.image}
                        alt={`${quickViewProduct.name} ${i}`}
                        className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      {quickViewProduct.name}
                    </h2>
                    <div className="flex items-center mb-4">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className={`ri-star-${i < Math.floor(quickViewProduct.rating) ? 'fill' : 'line'} text-yellow-400`}></i>
                        ))}
                      </div>
                      <span className="text-gray-500 ml-2">({quickViewProduct.reviews} yorum)</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-3xl font-bold text-pink-600">
                      ₺{quickViewProduct.price.toLocaleString()}
                    </span>
                    {quickViewProduct.originalPrice && (
                      <span className="text-xl text-gray-400 line-through">
                        ₺{quickViewProduct.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <div>
                    <h4 className="font-semibold mb-2">Özellikler:</h4>
                    <ul className="space-y-1">
                      {quickViewProduct.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <i className="ri-check-line text-green-500 mr-2"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Renk Seçin:</h4>
                    <div className="flex space-x-3">
                      {quickViewProduct.colors.map((color, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                            selectedColor === color ? 'border-pink-600 scale-110' : 'border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Beden Seçin:</h4>
                    <div className="flex space-x-2">
                      {quickViewProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 border rounded-lg font-medium transition-all duration-200 ${
                            selectedSize === size
                              ? 'border-pink-600 bg-pink-50 text-pink-600'
                              : 'border-gray-300 hover:border-pink-300'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      onClick={addToCartFromQuickView}
                      className="flex-1 bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors whitespace-nowrap"
                    >
                      <i className="ri-shopping-cart-line mr-2"></i>
                      Sepete Ekle
                    </button>
                    <button
                      onClick={() => toggleFavorite(quickViewProduct)}
                      className={`px-4 py-3 rounded-lg border transition-colors whitespace-nowrap ${
                        favorites.has(quickViewProduct.id)
                          ? 'border-red-500 text-red-500 bg-red-50'
                          : 'border-gray-300 text-gray-600 hover:border-red-300 hover:text-red-500'
                      }`}
                    >
                      <i className={`${favorites.has(quickViewProduct.id) ? 'ri-heart-fill' : 'ri-heart-line'} mr-2`}></i>
                      {favorites.has(quickViewProduct.id) ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
