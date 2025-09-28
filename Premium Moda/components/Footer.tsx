'use client';

import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setNewsletterStatus('success');
      setEmail('');
      setTimeout(() => setNewsletterStatus(''), 3000);
    }
  };

  const footerSections = [
    {
      title: 'Hızlı Linkler',
      links: [
        { name: 'Anasayfa', href: '#anasayfa' },
        { name: 'Koleksiyonlar', href: '#koleksiyonlar' },
        { name: 'Hakkımızda', href: '#hakkımızda' },
        { name: 'İletişim', href: '#iletişim' }
      ]
    },
    {
      title: 'Kategoriler',
      links: [
        { name: 'Elbiseler', href: '#' },
        { name: 'Bluzlar', href: '#' },
        { name: 'Pantolonlar', href: '#' },
        { name: 'Ceketler', href: '#' },
        { name: 'Aksesuarlar', href: '#' },
        { name: 'Ayakkabılar', href: '#' }
      ]
    },
    {
      title: 'Müşteri Hizmetleri',
      links: [
        { name: 'Sipariş Takibi', href: '#' },
        { name: 'İade & Değişim', href: '#' },
        { name: 'Kargo Bilgileri', href: '#' },
        { name: 'Beden Rehberi', href: '#' },
        { name: 'SSS', href: '#' },
        { name: 'Canlı Destek', href: '#' }
      ]
    },
    {
      title: 'Kurumsal',
      links: [
        { name: 'Hakkımızda', href: '#hakkımızda' },
        { name: 'Kariyer', href: '#' },
        { name: 'Basın', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Gizlilik Politikası', href: '#' },
        { name: 'Kullanım Koşulları', href: '#' }
      ]
    }
  ];

  const socialMedia = [
    { icon: 'ri-instagram-line', name: 'Instagram', href: '#', color: 'hover:text-pink-500' },
    { icon: 'ri-facebook-line', name: 'Facebook', href: '#', color: 'hover:text-blue-500' },
    { icon: 'ri-twitter-line', name: 'Twitter', href: '#', color: 'hover:text-blue-400' },
    { icon: 'ri-pinterest-line', name: 'Pinterest', href: '#', color: 'hover:text-red-500' },
    { icon: 'ri-youtube-line', name: 'YouTube', href: '#', color: 'hover:text-red-600' },
    { icon: 'ri-linkedin-line', name: 'LinkedIn', href: '#', color: 'hover:text-blue-600' }
  ];

  const paymentMethods = [
    { name: 'Visa', icon: 'ri-visa-line' },
    { name: 'Mastercard', icon: 'ri-mastercard-line' },
    { name: 'American Express', icon: 'ri-bank-card-line' },
    { name: 'PayPal', icon: 'ri-paypal-line' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="text-center lg:text-left mb-6 lg:mb-0">
              <h3 className="text-3xl font-bold mb-2">Özel Fırsatları Kaçırmayın!</h3>
              <p className="text-pink-100 text-lg">
                Yeni koleksiyonlar, özel indirimler ve moda haberleri için e-posta listemize katılın.
              </p>
            </div>
            
            <form onSubmit={handleNewsletterSubmit} className="flex w-full lg:w-auto max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-posta adresiniz"
                required
                className="flex-1 px-6 py-4 rounded-l-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white text-sm"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-pink-600 rounded-r-full font-semibold hover:bg-pink-50 transition-colors duration-300 whitespace-nowrap"
              >
                <i className="ri-send-plane-line mr-2"></i>
                Abone Ol
              </button>
            </form>
          </div>
          
          {newsletterStatus === 'success' && (
            <div className="mt-4 text-center">
              <p className="text-pink-100 animate-fade-in">
                <i className="ri-check-circle-line mr-2"></i>
                Başarıyla abone oldunuz! Teşekkür ederiz.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="font-['Pacifico'] text-3xl text-white mb-4">
                Premium Moda
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                2008 yılından bu yana kadınların kendilerini özel hissetmelerini sağlayan 
                benzersiz moda deneyimleri sunuyoruz.
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-4">Bizi Takip Edin</h4>
              <div className="flex space-x-3">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full transition-all duration-300 transform hover:scale-110 ${social.color}`}
                    title={social.name}
                  >
                    <i className={`${social.icon} text-lg`}></i>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Güvenli Ödeme</h4>
              <div className="flex space-x-3">
                {paymentMethods.map((method, index) => (
                  <div
                    key={index}
                    className="w-12 h-8 flex items-center justify-center bg-white rounded border border-gray-300"
                    title={method.name}
                  >
                    <i className={`${method.icon} text-gray-700`}></i>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="mb-4 lg:mb-0">
              <p className="text-gray-400 text-sm">
                © 2024 Premium Moda. Tüm hakları saklıdır.
              </p>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center">
                <i className="ri-phone-line mr-2 text-pink-400"></i>
                <span>+90 (212) 555-0123</span>
              </div>
              <div className="flex items-center">
                <i className="ri-mail-line mr-2 text-pink-400"></i>
                <span>info@premiummoda.com</span>
              </div>
              <div className="flex items-center">
                <i className="ri-map-pin-line mr-2 text-pink-400"></i>
                <span>Nişantaşı, İstanbul</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap justify-center items-center space-x-4 text-xs text-gray-500">
            <span>SSL Güvenlik Sertifikalı</span>
            <span>•</span>
            <span>ETBIS Üyesi</span>
            <span>•</span>
            <span>TOBB Üyesi</span>
            <span>•</span>
            <span>ISO 9001 Kalite Belgesi</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-950 py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 text-xs" suppressHydrationWarning={true}>
            Son güncelleme: {new Date().toLocaleDateString('tr-TR')}
          </p>
        </div>
      </div>
    </footer>
  );
}