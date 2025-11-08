import React, { useState, useEffect } from 'react';

// Import images from assets folder
import carousel1 from '../assets/img/carousel-1.jpg';
import aboutImg from '../assets/img/about.jpg';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [
    { src: carousel1, alt: "Perfect Home 1" },
    { src: aboutImg, alt: "About Us" }
  ];

  // Handle image load errors
  const handleImageError = (e) => {
    console.error('Image failed to load:', e.target.src);
    // You can set a fallback image here
    e.target.src = 'https://via.placeholder.com/800x600/20B2AA/ffffff?text=Image+Not+Found';
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="container-fluid header bg-white p-0">
      <div className="row g-0 align-items-center flex-column-reverse flex-md-row">
        <div className="col-md-6 p-5 mt-lg-5">
          <h1 className="display-5 animated fadeIn mb-4">
            Find A <span className="text-primary">Perfect Home</span> To Live With Your Family
          </h1>
          <p className="animated fadeIn mb-4 pb-2">
            Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. 
            Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr.
          </p>
          <a href="" className="btn btn-primary py-3 px-5 me-3 animated fadeIn">
            Get Started
          </a>
        </div>
        
        <div className="col-md-6 animated fadeIn">
          <div className="position-relative">
            {/* Carousel Images */}
            <div className="carousel-container" style={{ overflow: 'hidden' }}>
              <div 
                className="carousel-wrapper d-flex transition-transform"
                style={{ 
                  transform: `translateX(-${currentSlide * 100}%)`,
                  transition: 'transform 0.5s ease-in-out'
                }}
              >
                {images.map((image, index) => (
                  <div key={index} className="carousel-item flex-shrink-0 w-100">
                    <img 
                      className="img-fluid w-100" 
                      src={image.src} 
                      alt={image.alt}
                      onError={handleImageError}
                      style={{ 
                        objectFit: 'cover', 
                        height: '400px', // Set a fixed height
                        width: '100%' 
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button 
              className="carousel-control-prev position-absolute top-50 start-0 translate-middle-y btn btn-dark btn-sm ms-2"
              onClick={goToPrevious}
              style={{ zIndex: 10 }}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            
            <button 
              className="carousel-control-next position-absolute top-50 end-0 translate-middle-y btn btn-dark btn-sm me-2"
              onClick={goToNext}
              style={{ zIndex: 10 }}
            >
              <i className="fas fa-chevron-right"></i>
            </button>

            {/* Dots Indicators */}
            <div className="carousel-indicators position-absolute bottom-0 start-50 translate-middle-x mb-3">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`btn btn-sm mx-1 ${currentSlide === index ? 'btn-primary' : 'btn-outline-primary'}`}
                  style={{ width: '12px', height: '12px', borderRadius: '50%' }}
                  onClick={() => goToSlide(index)}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;