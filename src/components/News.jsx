import { useState, useEffect } from 'react';
import { useLanguage } from "../context/LanguageContext";
import "./News.css";

// Array de novedades - fácil de actualizar
const newsData = [
  {
    id: 1,
    titleEs: "Técnico de Soporte Certificado por Cisco",
    titleEn: "Cisco Certified Support Technician",
    date: "2025-06-10",
    image: "/cisco_curso.png"
  },
  {
    id: 2,
    titleEs: "Programación con IA",
    titleEn: "AI programming",
    date: "2025-09-30",
    image: "/moure_curso.png"
  },
  {
    id: 3,
    titleEs: "n8n automatización de flujos de trabajo",
    titleEn: "n8n workflow automation",
    date: "2025-10-02",
    image: "/n8n_proyect.png"
  }
];

const News = () => {
  const { t, language } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);

  // Duplicar las noticias para hacer el efecto infinito
  const infiniteNews = [...newsData, ...newsData, ...newsData];

  return (
    <section id="news" className="news">
      <h2>{t('news.title')}</h2>
      <div className="news-container">
        <div 
          className={`news-carousel ${isPaused ? 'paused' : ''}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="carousel-track">
            {infiniteNews.map((item, index) => (
              <div key={`${item.id}-${index}`} className="news-card">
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
      </div>
    </section>
  );
};

export default News;

