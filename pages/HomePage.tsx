import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { ArrowRight, Star, Clock, Shield, Sparkles } from 'lucide-react';

const HomePage: React.FC = () => {
  const { services } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Select top 4 services for the carousel
  const heroSlides = services.slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section with Carousel */}
      <section className="relative bg-indigo-950 text-white py-28 overflow-hidden min-h-[650px] flex items-center">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          {heroSlides.map((service, index) => (
            <div key={service.id} className="absolute inset-0 w-full h-full">
               <img 
                src={service.imageUrl}
                alt={service.name}
                className={`w-full h-full object-cover transition-all duration-[1500ms] ease-in-out transform ${
                  index === currentSlide ? 'opacity-60 scale-105' : 'opacity-0 scale-100'
                }`}
              />
            </div>
          ))}
          {/* Improved Gradient Overlay: Lighter and more transparent on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/95 via-indigo-950/70 to-transparent/10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-indigo-500/20 backdrop-blur-md border border-indigo-400/30 rounded-full px-4 py-1.5 text-sm font-medium text-indigo-200 mb-6 animate-slide-up">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-400"></span>
              </span>
              {heroSlides[currentSlide]?.name ? `Destacado: ${heroSlides[currentSlide].name}` : 'Gestión inteligente'}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight animate-slide-up animation-delay-100">
              Tu Estilo, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-purple-200 to-white">
                Tu Tiempo.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-indigo-100/90 mb-10 leading-relaxed max-w-lg animate-slide-up animation-delay-200">
              La plataforma premium para reservar citas. Sin llamadas, sin esperas. 
              Gestión autónoma y elegante desde cualquier dispositivo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-slide-up animation-delay-300">
              <Link 
                to="/book" 
                className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:-translate-y-1"
              >
                Reservar Cita <ArrowRight className="h-5 w-5" />
              </Link>
              <a 
                href="#services" 
                onClick={scrollToServices}
                className="bg-transparent border border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all flex items-center justify-center cursor-pointer backdrop-blur-sm"
              >
                Explorar Servicios
              </a>
            </div>

            {/* Carousel Indicators */}
            <div className="flex gap-3 animate-fade-in animation-delay-500">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === currentSlide ? 'w-10 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Ir a imagen ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-50 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-300 group hover:-translate-y-2 animate-slide-up animation-delay-100">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform duration-300">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Disponibilidad 24/7</h3>
              <p className="text-slate-600 leading-relaxed">Olvídate de los horarios de oficina. Nuestro sistema está activo todo el día para que reserves cuando quieras.</p>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-300 group hover:-translate-y-2 animate-slide-up animation-delay-200">
              <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform duration-300">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Seguridad Total</h3>
              <p className="text-slate-600 leading-relaxed">Confirmaciones inmediatas vía email y recordatorios automáticos. Tus datos y tus citas están protegidos.</p>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-300 group hover:-translate-y-2 animate-slide-up animation-delay-300">
              <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform duration-300">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Experiencia Premium</h3>
              <p className="text-slate-600 leading-relaxed">Trabajamos solo con los expertos mejor calificados. Garantizamos calidad en cada servicio que reserves.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section id="services" className="py-24 bg-slate-50/80 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Servicios Populares</h2>
            <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Explora nuestra selección premium diseñada específicamente para tu bienestar y estilo.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.slice(0, 4).map((service, idx) => (
              <div 
                key={service.id} 
                className={`bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-500 group hover:-translate-y-3 animate-scale-in`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="h-60 overflow-hidden relative">
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10"></div>
                  <img 
                    src={service.imageUrl} 
                    alt={service.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold text-indigo-900 shadow-sm border border-indigo-100">
                    ${service.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">{service.category}</div>
                  <h3 className="font-bold text-lg text-slate-900 mb-3 truncate">{service.name}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-6 h-10 leading-relaxed">{service.description}</p>
                  <Link 
                    to="/book" 
                    className="block w-full text-center py-3.5 border border-indigo-600 text-indigo-600 rounded-xl text-sm font-bold hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-indigo-500/20"
                  >
                    Reservar Ahora
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-16 animate-fade-in animation-delay-500">
            <Link to="/book" className="inline-flex items-center gap-2 text-slate-600 font-medium hover:text-indigo-600 px-6 py-3 rounded-full hover:bg-indigo-50 transition-all">
              Ver todos los servicios disponibles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;