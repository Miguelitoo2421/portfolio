import './TechCarouselVertical.css';

const TechCarouselVertical = () => {
  const technologies = [
    "/html.png",
    "/css.png",
    "/javascript.png",
    "/VSCODE.png",
    "/Tailwind.png",
    "/php.png",
    "/mysql.png",
    "/Laravel.png",
    "/git.png"
  ];

  // Crear secuencia continua para el efecto infinito
  const continuousTechnologies = [
    ...technologies,
    ...technologies,
    ...technologies,
    ...technologies
  ];

  return (
    <div className="tech-carousel-vertical">
      <div className="tech-marquee-content">
        {continuousTechnologies.map((tech, index) => (
          <div key={index} className="tech-carousel-item">
            <img src={tech} alt="technology" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechCarouselVertical;

