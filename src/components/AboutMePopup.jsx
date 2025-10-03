import { useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import './AboutMePopup.css';

const AboutMePopup = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="about-me-popup-container">
      <button 
        className="about-me-button"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        aria-label="About Me"
      >
        <FaInfoCircle className="about-me-icon" />
      </button>

      {isOpen && (
        <div 
          className="about-me-panel"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
        >
          <h3>{t('about.title')}</h3>
          <div className="about-me-content">
            {t('about.description').map((paragraph, index) => (
              paragraph && <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutMePopup;

