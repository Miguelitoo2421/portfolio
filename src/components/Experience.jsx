import "./Experience.css";
import InfoCard from "./InfoCard";
import { useLanguage } from "../context/LanguageContext";

const Experience = () => {
  const { t } = useLanguage();
  
  const education = [
    {
      title: t('experience.educationItems.cyber.title'),
      institution: t('experience.educationItems.cyber.institution'),
      image: "/bridge.png",
      endDate: "Abril 2025"
    },
    {
      title: t('experience.educationItems.web.title'),
      institution: t('experience.educationItems.web.institution'),
      image: "/iron.png",
      endDate: "Diciembre 2024"
    },
    {
      title: t('experience.educationItems.python.title'),
      institution: t('experience.educationItems.python.institution'),
      image: "/coursera.png",
      endDate: "Enero 2024"
    },
    {
      title: t('experience.educationItems.java.title'),
      institution: t('experience.educationItems.java.institution'),
      image: "/udemy.png",
      endDate: "Mayo 2024"
    },
    {
      title: t('experience.educationItems.ai.title'),
      institution: t('experience.educationItems.ai.institution'),
      image: "/coursera.png",
      endDate: "Octubre 2024"
    },
    {
      title: t('experience.educationItems.dam.title'),
      institution: t('experience.educationItems.dam.institution'),
      image: "/uax.png",
      endDate: "Julio 2023 / Julio 2025"
    },
    {
      title: t('experience.educationItems.business.title'),
      institution: t('experience.educationItems.business.institution'),
      image: "/ucab.png",
      endDate: "Julio 2014"
    },
    {
      title: t('experience.educationItems.highschool.title'),
      institution: t('experience.educationItems.highschool.institution'),
      image: "/salle.png",
      endDate: "Febrero 2009"
    }
  ];

  const work = [
    {
      title: t('experience.workItems.ioon.title'),
      company: t('experience.workItems.ioon.company'),
      image: "/ioon.png", // Asegúrate de usar el nombre correcto de tu archivo
      startDate: "Junio 2025",
      endDate: t('experience.present'),
      location: "Madrid, España"
    },
    {
      title: t('experience.workItems.sould.title'),
      company: t('experience.workItems.sould.company'),
      image: "/sould.png",
      startDate: "Enero 2025",
      endDate: t('experience.present'),
      location: "Madrid, España"
    },
    {
      title: t('experience.workItems.terra.title'),
      company: t('experience.workItems.terra.company'),
      image: "/terra.png", // Asegúrate de usar el nombre correcto de tu archivo
      startDate: "Abril 2018",
      endDate: "Diciembre 2023",
      location: "Madrid, España"
    },
    {
      title: t('experience.workItems.vincci.title'),
      company: t('experience.workItems.vincci.company'),
      image: "/vincci.png",
      startDate: "Enero 2017",
      endDate: "Marzo 2018",
      location: "Madrid, España"
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <h2 className="experience-title">{t('experience.title')}</h2>
      <h3 className="column-title">{t('experience.education')}</h3>
      <div className="exp-grid exp-grid-3">
        {education.slice(0, 3).map((item, idx) => (
          <InfoCard
            key={idx}
            image={item.image}
            main={item.title}
            sub={item.institution}
            date={item.endDate}
          />
        ))}
      </div>
      <div className="exp-grid exp-grid-3">
        {education.slice(3, 6).map((item, idx) => (
          <InfoCard
            key={idx}
            image={item.image}
            main={item.title}
            sub={item.institution}
            date={item.endDate}
          />
        ))}
      </div>
      <div className="exp-grid exp-grid-1">
        <InfoCard
          image={education[6].image}
          main={education[6].title}
          sub={education[6].institution}
          date={education[6].endDate}
        />
      </div>
      <h3 className="column-title">{t('experience.work')}</h3>
      <div className="exp-grid exp-grid-2">
        {work.slice(0, 2).map((item, idx) => (
          <InfoCard
            key={idx}
            image={item.image}
            main={item.title}
            sub={item.company}
            date={`${item.startDate} - ${item.endDate}`}
            location={item.location}
          />
        ))}
      </div>
      <div className="exp-grid exp-grid-2">
        {work.slice(2, 4).map((item, idx) => (
          <InfoCard
            key={idx}
            image={item.image}
            main={item.title}
            sub={item.company}
            date={`${item.startDate} - ${item.endDate}`}
            location={item.location}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience; 