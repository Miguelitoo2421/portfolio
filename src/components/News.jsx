import { useState, useEffect } from 'react';
import { useLanguage } from "../context/LanguageContext";
import { newsData } from "../data/newsData";
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import "./News.css";

/**
 * Carrusel de Noticias con Ventana Deslizante
 * 
 * CONFIGURACIÓN:
 * - Siempre muestra 2 noticias centradas
 * - Flecha derecha: se va la izquierda, entra nueva por derecha
 * - Flecha izquierda: se va la derecha, entra nueva por izquierda
 * - autoplayDelay: Tiempo en ms para autoplay (5000 = 5 segundos)
 */
const News = () => {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Configuración
  const autoplayDelay = 5000;
  const transitionDuration = 500;

  // Detectar móvil
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (!isAutoplay || isMobile) return;

    const interval = setInterval(() => {
      handleNext();
    }, autoplayDelay);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoplay, isMobile]);

  // Navegar al siguiente (flecha derecha)
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % newsData.length);
  };

  // Navegar al anterior (flecha izquierda)
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + newsData.length) % newsData.length);
  };

  // Obtener las 2 noticias visibles actualmente
  const getVisibleNews = () => {
    if (isMobile) {
      return [newsData[currentIndex]];
    }
    const nextIndex = (currentIndex + 1) % newsData.length;
    return [newsData[currentIndex], newsData[nextIndex]];
  };

  const visibleNews = getVisibleNews();

  return (
    <section id="news" className="news">
      <h2>{t('news.title')}</h2>
      
      <div className="news-container">
        <div 
          className="news-carousel"
          onMouseEnter={() => setIsAutoplay(false)}
          onMouseLeave={() => setIsAutoplay(true)}
        >
          {/* Botón Anterior */}
          <button 
            className="carousel-arrow carousel-arrow-prev"
            onClick={handlePrev}
            aria-label="Anterior"
          >
            <FaChevronLeft />
          </button>

          {/* Contenedor de noticias visibles */}
          <div className="carousel-viewport">
            <div className="carousel-content">
              {visibleNews.map((item, index) => (
                <div 
                  key={`${item.id}-${currentIndex}-${index}`} 
                  className="news-card"
                  style={{
                    animation: `fadeIn ${transitionDuration}ms ease-in-out`
                  }}
                >
                  <div className="news-image">
                    <img 
                      src={item.image} 
                      alt={language === 'es' ? item.titleEs : item.titleEn}
                      onError={(e) => {
                        e.target.src = '/placeholder-profile.jpg';
                      }}
                    />
                  </div>
                  <div className="news-content">
                    <h3>{language === 'es' ? item.titleEs : item.titleEn}</h3>
                    <p className="news-date">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Botón Siguiente */}
          <button 
            className="carousel-arrow carousel-arrow-next"
            onClick={handleNext}
            aria-label="Siguiente"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Indicadores (puntos) */}
        <div className="carousel-indicators">
          {newsData.map((_, index) => (
            <button
              key={index}
              className={`indicator-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir a noticia ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;

