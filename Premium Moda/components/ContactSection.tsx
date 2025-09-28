
'use client';

import { useState, useEffect } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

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

    const element = document.getElementById('contact-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'message' && value.length > 500) {
      return;
    }
    
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      alert('Lütfen adınızı ve soyadınızı giriniz.');
      return false;
    }
    if (!formData.email.trim()) {
      alert('Lütfen e-posta adresinizi giriniz.');
      return false;
    }
    if (!formData.email.includes('@')) {
      alert('Lütfen geçerli bir e-posta adresi giriniz.');
      return false;
    }
    if (!formData.subject) {
      alert('Lütfen bir konu seçiniz.');
      return false;
    }
    if (!formData.message.trim()) {
      alert('Lütfen mesajınızı yazınız.');
      return false;
    }
    if (formData.message.length < 10) {
      alert('Mesajınız en az 10 karakter olmalıdır.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);

      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(''), 5000);
    }
  };

  const contactInfo = [
    {
      icon: 'ri-map-pin-line',
      title: 'Adres',
      details: ['Nişantaşı Mahallesi', 'Teşvikiye Cad. No: 45/A', 'Şişli/İstanbul'],
      color: 'text-pink-600 bg-pink-100'
    },
    {
      icon: 'ri-phone-line',
      title: 'Telefon',
      details: ['+90 (212) 555-0123', '+90 (555) 123-4567'],
      color: 'text-blue-600 bg-blue-100'
    },
    {
      icon: 'ri-mail-line',
      title: 'E-posta',
      details: ['info@premiummoda.com', 'satis@premiummoda.com'],
      color: 'text-green-600 bg-green-100'
    },
    {
      icon: 'ri-time-line',
      title: 'Çalışma Saatleri',
      details: ['Pazartesi - Cumartesi: 10:00-20:00', 'Pazar: 12:00-18:00'],
      color: 'text-purple-600 bg-purple-100'
    }
  ];

  const socialMedia = [
    { icon: 'ri-instagram-line', name: 'Instagram', followers: '125K', color: 'hover:text-pink-500', url: '#' },
    { icon: 'ri-facebook-line', name: 'Facebook', followers: '85K', color: 'hover:text-blue-500', url: '#' },
    { icon: 'ri-twitter-line', name: 'Twitter', followers: '42K', color: 'hover:text-blue-400', url: '#' },
    { icon: 'ri-pinterest-line', name: 'Pinterest', followers: '67K', color: 'hover:text-red-500', url: '#' }
  ];

  return (
    <section id="iletişim" className="py-20 bg-gradient-to-b from-white to-pink-50/30">
      <div className="container mx-auto px-4" id="contact-section">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sorularınız, önerileriniz veya özel taleplerin için bizimle iletişime geçmekten çekinmeyin. 
            Size en iyi hizmeti sunmak için buradayız.
          </p>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 transition-all duration-1000 delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8">İletişim Bilgileri</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 flex items-center justify-center rounded-full ${info.color}`}>
                    <i className={`${info.icon} text-xl`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">{info.title}</h4>
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-gray-600 text-sm">{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Sosyal Medyada Takip Edin</h4>
              <div className="flex space-x-4">
                {socialMedia.map((social, index) => (
                  <button
                    key={index}
                    onClick={() => window.open(social.url, '_blank')}
                    className={`w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group ${social.color}`}
                  >
                    <i className={`${social.icon} text-xl text-gray-600 group-hover:scale-110 transition-transform duration-300`}></i>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-2 mt-4">
                {socialMedia.map((social, index) => (
                  <div key={index} className="text-center">
                    <p className="text-xs text-gray-500">{social.name}</p>
                    <p className="text-sm font-semibold text-gray-700">{social.followers}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Mesaj Gönderin</h3>
            
            <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ad Soyad *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-sm"
                    placeholder="Adınız ve soyadınız"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-posta *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-sm"
                    placeholder="ornek@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-sm"
                  placeholder="+90 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Konu *
                </label>
                <div className="relative">
                  <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-sm appearance-none cursor-pointer"
                  >
                    <option value="">Konu seçiniz</option>
                    <option value="genel">Genel Bilgi</option>
                    <option value="urun">Ürün Hakkında</option>
                    <option value="siparis">Sipariş Durumu</option>
                    <option value="iade">İade/Değişim</option>
                    <option value="oneri">Öneri/Şikayet</option>
                    <option value="is-birligi">İş Birliği</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-gray-400"></i>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mesajınız *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={500}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 resize-none text-sm"
                  placeholder="Mesajınızı buraya yazınız... (maksimum 500 karakter)"
                />
                <div className="text-right text-xs text-gray-500 mt-1">
                  {formData.message.length}/500 karakter
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Gönderiliyor...
                  </div>
                ) : (
                  <>
                    <i className="ri-send-plane-line mr-2"></i>
                    Mesajı Gönder
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl animate-fade-in">
                  <div className="flex items-center">
                    <i className="ri-check-circle-line text-xl mr-2"></i>
                    <span>Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.</span>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl animate-fade-in">
                  <div className="flex items-center">
                    <i className="ri-error-warning-line text-xl mr-2"></i>
                    <span>Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyiniz.</span>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className={`bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-1000 delay-700 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Mağaza Konumumuz</h3>
            <p className="text-gray-600 text-center mb-6">
              Nişantaşı'nın kalbinde, size en yakın moda deneyimi sunuyoruz.
            </p>
          </div>
          
          <div className="h-96 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.654837755842!2d28.9948687!3d41.0460869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab7650656bd63%3A0x8ca058b28c20b6c3!2zVGXFn3Zpa2l5ZSBDZC4sIMWeacWfbGkv0LDRgdGC0LDQvdCx0YPQuw!5e0!3m2!1str!2str!4v1644000000000!5m2!1str!2str"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-pink-600 rounded-full animate-pulse mr-3"></div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Premium Moda Butik</p>
                  <p className="text-gray-600 text-xs">Teşvikiye Cad. No: 45/A</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
