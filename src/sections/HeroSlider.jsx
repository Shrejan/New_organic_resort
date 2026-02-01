import { useState, useEffect } from 'react';
import './HeroSlider.css';

export default function HeroSlider() {
  const slides = [
    {
      id: 1,
      title: 'Welcome to Organic Resort',
      subtitle: 'Experience Nature\'s Luxury',
      image: './public/h1.jpg',
      textColor: '#fff'
    },
    {
      id: 2,
      title: 'Sustainable Living',
      subtitle: 'Eco-Friendly Elegance',
      image: './public/h2.jpg',
      textColor: '#fff'
    },
    {
      id: 3,
      title: 'Discover Paradise',
      subtitle: 'Unwind in Nature\'s Embrace',
      image: './public/h3.jpg',
      textColor: '#fff'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section
      className="hero-slider"
      style={{ 
        backgroundImage: `url('${slide.image}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="hero-content" style={{ color: slide.textColor }}>
        <h1 className="hero-title">{slide.title}</h1>
        <p className="hero-subtitle">{slide.subtitle}</p>
      </div>

      <button className="slider-btn prev-btn" onClick={prevSlide}>
        ‹
      </button>
      <button className="slider-btn next-btn" onClick={nextSlide}>
        ›
      </button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
