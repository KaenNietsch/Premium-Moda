
'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const allProducts = [
    {
      id: 1,
      name: "Zarif Midi Elbise",
      category: "Elbiseler",
      price: 1299,
      originalPrice: 1699,
      image: "https://readdy.ai/api/search-image?query=elegant%20midi%20dress%20on%20professional%20model%2C%20studio%20lighting%2C%20clean%20white%20background%2C%20high-end%20fashion%20photography%2C%20sophisticated%20womens%20clothing%2C%20luxury%20boutique%20style&width=300&height=400&seq=dress1&orientation=portrait"
    },
    {
      id: 2,
      name: "Premium İpek Bluz",
      category: "Bluzlar",
      price: 899,
      image: "https://readdy.ai/api/search-image?query=premium%20silk%20blouse%20elegant%20womens%20top%2C%20professional%20fashion%20photography%2C%20clean%20background%2C%20luxury%20fabric%20texture%2C%20sophisticated%20business%20attire%2C%20high-quality%20clothing&width=300&height=400&seq=blouse1&orientation=portrait"
    },
    {
      id: 3,
      name: "Yüksek Bel Pantolon",
      category: "Pantolonlar",
      price: 799,
      originalPrice: 999,
      image: "https://readdy.ai/api/search-image?query=high%20waist%20elegant%20pants%20womens%20trousers%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20professional%20styling%2C%20luxury%20womens%20clothing%2C%20sophisticated%20business%20wear&width=300&height=400&seq=pants1&orientation=portrait"
    },
    {
      id: 4,
      name: "Klasik Blazer Ceket",
      category: "Ceketler",
      price: 1599,
      image: "https://readdy.ai/api/search-image?query=classic%20blazer%20jacket%20womens%20formal%20wear%2C%20elegant%20business%20attire%2C%20professional%20fashion%20photography%2C%20clean%20studio%20background%2C%20luxury%20clothing%2C%20sophisticated%20office%20wear&width=300&height=400&seq=blazer1&orientation=portrait"
    },
    {
      id: 5,
      name: "Bohemian Maxi Elbise",
      category: "Elbiseler",
      price: 1099,
      originalPrice: 1399,
      image: "https://readdy.ai/api/search-image?query=bohemian%20maxi%20dress%20flowing%20elegant%20womens%20dress%2C%20natural%20fabrics%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20luxury%20boho%20style%20clothing%2C%20sophisticated%20casual%20wear&width=300&height=400&seq=dress2&orientation=portrait"
    },
    {
      id: 6,
      name: "Lüks Deri Çanta",
      category: "Aksesuarlar",
      price: 2299,
      image: "https://readdy.ai/api/search-image?query=luxury%20leather%20handbag%20premium%20womens%20accessory%2C%20elegant%20design%2C%20studio%20lighting%2C%20clean%20background%2C%20high-end%20fashion%20photography%2C%20sophisticated%20leather%20goods%2C%20boutique%20style&width=300&height=400&seq=bag1&orientation=portrait"
    },
    {
      id: 7,
      name: "Casual Crop Bluz",
      category: "Bluzlar",
      price: 599,
      originalPrice: 799,
      image: "https://readdy.ai/api/search-image?query=casual%20crop%20top%20blouse%20womens%20casual%20wear%2C%20comfortable%20fabric%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20modern%20casual%20clothing%2C%20sophisticated%20everyday%20style&width=300&height=400&seq=blouse2&orientation=portrait"
    },
    {
      id: 8,
      name: "Wide Leg Pantolon",
      category: "Pantolonlar",
      price: 899,
      image: "https://readdy.ai/api/search-image?query=wide%20leg%20pants%20womens%20comfortable%20trousers%2C%20elegant%20flowing%20design%2C%20fashion%20model%2C%20studio%20photography%2C%20clean%20background%2C%20modern%20luxury%20clothing%2C%20sophisticated%20casual%20wear&width=300&height=400&seq=pants2&orientation=portrait"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const handleCartUpdate = (event) => {
      const product = event.detail.product;
      setCartItems(prev => {
        const existingItem = prev.find(item => 
          item.id === product.id && 
          item.selectedSize === product.selectedSize && 
          item.selectedColor === product.selectedColor
        );
        if (existingItem) {
          return prev.map(item => 
            item.id === product.id && 
            item.selectedSize === product.selectedSize && 
            item.selectedColor === product.selectedColor
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });
    };

    const handleFavoriteUpdate = (event) => {
      const product = event.detail.product;
      const action = event.detail.action;
      
      setFavorites(prev => {
        if (action === 'add') {
          return [...prev.filter(item => item.id !== product.id), product];
        } else {
          return prev.filter(item => item.id !== product.id);
        }
      });
    };

    window.addEventListener('itemAddedToCart', handleCartUpdate);
    window.addEventListener('favoriteToggled', handleFavoriteUpdate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('itemAddedToCart', handleCartUpdate);
      window.removeEventListener('favoriteToggled', handleFavoriteUpdate);
    };
  }, []);

  const navItems = [
    { name: 'Anasayfa', href: '#anasayfa' },
    { name: 'Koleksiyonlar', href: '#koleksiyonlar' },
    { name: 'Hakkımızda', href: '#hakkımızda' },
    { name: 'İletişim', href: '#iletişim' }
  ];

  const removeFromCart = (id, selectedSize, selectedColor) => {
    setCartItems(prev => prev.filter(item => 
      !(item.id === id && item.selectedSize === selectedSize && item.selectedColor === selectedColor)
    ));
  };

  const updateCartQuantity = (id, selectedSize, selectedColor, change) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === selectedSize && item.selectedColor === selectedColor) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeFromFavorites = (id) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const searchResults = searchQuery ? allProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  ) : [];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm py-4'
    }`}>
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between">
          <div 
            className="font-['Pacifico'] text-2xl md:text-3xl text-gray-800 cursor-pointer hover:text-pink-600 transition-colors duration-300"
            onClick={() => scrollToSection('#anasayfa')}
          >
            Premium Moda
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-pink-600 font-medium transition-all duration-300 relative group whitespace-nowrap"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-600 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="w-10 h-10 flex items-center justify-center hover:text-pink-600 transition-all duration-300 hover:bg-pink-50 rounded-full"
              >
                <i className="ri-search-line text-xl"></i>
              </button>

              {isSearchOpen && (
                <div className="absolute top-12 right-0 w-80 bg-white rounded-xl shadow-xl border p-4 animate-slide-down z-50">
                  <div className="flex items-center">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ürün ara..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                    />
                    <button className="ml-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors whitespace-nowrap">
                      <i className="ri-search-line"></i>
                    </button>
                  </div>
                  {searchQuery && (
                    <div className="mt-4 max-h-64 overflow-y-auto">
                      <p className="text-sm text-gray-500 mb-2">"{searchQuery}" için {searchResults.length} sonuç:</p>
                      <div className="space-y-2">
                        {searchResults.length > 0 ? searchResults.map(product => (
                          <div key={product.id} className="flex items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                            <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded" />
                            <div className="ml-3 flex-1">
                              <p className="text-sm font-medium">{product.name}</p>
                              <p className="text-xs text-gray-500">{product.category}</p>
                              <p className="text-xs text-pink-600 font-semibold">₺{product.price.toLocaleString()}</p>
                            </div>
                          </div>
                        )) : (
                          <p className="text-sm text-gray-500 text-center py-4">Sonuç bulunamadı</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="relative">
              <button 
                onClick={() => setIsFavoritesOpen(!isFavoritesOpen)}
                className="w-10 h-10 flex items-center justify-center hover:text-pink-600 transition-all duration-300 hover:bg-pink-50 rounded-full relative"
              >
                <i className="ri-heart-line text-xl"></i>
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse font-semibold">
                    {favorites.length}
                  </span>
                )}
              </button>

              {isFavoritesOpen && (
                <div className="absolute top-12 right-0 w-80 bg-white rounded-xl shadow-xl border p-4 animate-slide-down max-h-96 overflow-y-auto z-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-800">Favorilerim</h3>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{favorites.length} ürün</span>
                  </div>
                  {favorites.length === 0 ? (
                    <div className="text-center py-8">
                      <i className="ri-heart-line text-4xl text-gray-300 mb-2"></i>
                      <p className="text-gray-500">Henüz favori ürününüz yok</p>
                      <p className="text-xs text-gray-400 mt-1">Beğendiğiniz ürünleri favorilere ekleyin</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {favorites.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors">
                          <div className="flex items-center flex-1">
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                            <div className="ml-3 flex-1">
                              <p className="font-medium text-sm text-gray-800">{item.name}</p>
                              <p className="text-pink-600 text-sm font-semibold">₺{item.price.toLocaleString()}</p>
                              {item.originalPrice && (
                                <p className="text-xs text-gray-400 line-through">₺{item.originalPrice.toLocaleString()}</p>
                              )}
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromFavorites(item.id)}
                            className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-full transition-colors ml-2"
                          >
                            <i className="ri-close-line text-sm"></i>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="relative">
              <button 
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="w-10 h-10 flex items-center justify-center hover:text-pink-600 transition-all duration-300 hover:bg-pink-50 rounded-full relative"
              >
                <i className="ri-shopping-bag-line text-xl"></i>
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse font-semibold">
                    {cartItemsCount}
                  </span>
                )}
              </button>

              {isCartOpen && (
                <div className="absolute top-12 right-0 w-96 bg-white rounded-xl shadow-xl border animate-slide-down max-h-96 overflow-hidden flex flex-col z-50">
                  <div className="p-4 border-b bg-gray-50">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-800">Sepetim</h3>
                      <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full">{cartItemsCount} ürün</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-4">
                    {cartItems.length === 0 ? (
                      <div className="text-center py-8">
                        <i className="ri-shopping-bag-line text-4xl text-gray-300 mb-2"></i>
                        <p className="text-gray-500">Sepetiniz boş</p>
                        <p className="text-xs text-gray-400 mt-1">Ürün eklemek için alışverişe başlayın</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cartItems.map((item, index) => (
                          <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${index}`} className="flex items-center p-3 hover:bg-gray-50 rounded-lg border border-gray-100">
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                            <div className="ml-3 flex-1">
                              <p className="font-medium text-sm text-gray-800">{item.name}</p>
                              <p className="text-pink-600 text-sm font-semibold">₺{item.price.toLocaleString()}</p>
                              {item.selectedSize && (
                                <p className="text-xs text-gray-500">Beden: {item.selectedSize}</p>
                              )}
                              <div className="flex items-center mt-2">
                                <button 
                                  onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor, -1)}
                                  className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                                >
                                  <i className="ri-subtract-line text-xs"></i>
                                </button>
                                <span className="mx-3 text-sm font-medium min-w-[20px] text-center">{item.quantity}</span>
                                <button 
                                  onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor, 1)}
                                  className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                                >
                                  <i className="ri-add-line text-xs"></i>
                                </button>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                              className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-full transition-colors ml-2"
                            >
                              <i className="ri-delete-bin-line text-sm"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {cartItems.length > 0 && (
                    <div className="p-4 border-t bg-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-semibold text-gray-800">Toplam:</span>
                        <span className="font-bold text-lg text-pink-600">₺{cartTotal.toLocaleString()}</span>
                      </div>
                      <button className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors whitespace-nowrap">
                        <i className="ri-secure-payment-line mr-2"></i>
                        Ödemeye Geç (₺{cartTotal.toLocaleString()})
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <button 
              className="lg:hidden w-10 h-10 flex items-center justify-center hover:bg-pink-50 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line text-2xl transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-180' : ''}`}></i>
            </button>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 bg-white/95 backdrop-blur-md rounded-lg shadow-lg animate-slide-down">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left py-3 px-4 text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-all duration-300 whitespace-nowrap"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
