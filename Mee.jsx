import React, { useState, useEffect } from 'react'

// Import all testimonial images
import testimonial1 from '../assets/img/testimonial-1.jpg'
import testimonial2 from '../assets/img/testimonial-2.jpg'
import testimonial3 from '../assets/img/testimonial-3.jpg'

const Mee = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Testimonial data
  const testimonials = [
    {
      id: 1,
      text: "Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet est kasd kasd erat eos",
      image: testimonial1,
      name: "Sarah Johnson",
      profession: "Marketing Director"
    },
    {
      id: 2,
      text: "Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet est kasd kasd erat eos",
      image: testimonial2,
      name: "Michael Brown",
      profession: "Business Owner"
    },
    {
      id: 3,
      text: "Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet est kasd kasd erat eos",
      image: testimonial3,
      name: "Emma Davis",
      profession: "Real Estate Investor"
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [testimonials.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: '600px'}}>
          <h1 className="mb-3">Our Clients Say!</h1>
          <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
        </div>
        
        {/* Custom Carousel */}
        <div className="position-relative">
          <div className="testimonial-container d-flex justify-content-center">
            <div className="testimonial-item bg-light rounded p-3" style={{maxWidth: '600px', width: '100%'}}>
              <div className="bg-white border rounded p-4">
                <p>{testimonials[currentSlide].text}</p>
                <div className="d-flex align-items-center">
                  <img 
                    className="img-fluid flex-shrink-0 rounded" 
                    src={testimonials[currentSlide].image} 
                    alt={`${testimonials[currentSlide].name} testimonial`}
                    style={{width: '45px', height: '45px'}} 
                  />
                  <div className="ps-3">
                    <h6 className="fw-bold mb-1">{testimonials[currentSlide].name}</h6>
                    <small>{testimonials[currentSlide].profession}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            className="btn btn-primary position-absolute top-50 start-0 translate-middle-y ms-3"
            onClick={prevSlide}
            style={{zIndex: 10, borderRadius: '50%', width: '40px', height: '40px'}}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button 
            className="btn btn-primary position-absolute top-50 end-0 translate-middle-y me-3"
            onClick={nextSlide}
            style={{zIndex: 10, borderRadius: '50%', width: '40px', height: '40px'}}
          >
            <i className="fas fa-chevron-right"></i>
          </button>

          {/* Dots Navigation */}
          <div className="text-center mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`btn btn-sm mx-1 ${currentSlide === index ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => goToSlide(index)}
                style={{borderRadius: '50%', width: '12px', height: '12px', padding: '0'}}
              />
            ))}
          </div>
        </div>

        {/* Alternative: Show all testimonials without carousel */}
        <div className="row g-4 mt-5 d-none">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="col-lg-4 col-md-6">
              <div className="testimonial-item bg-light rounded p-3 h-100">
                <div className="bg-white border rounded p-4 h-100 d-flex flex-column">
                  <p className="flex-grow-1">{testimonial.text}</p>
                  <div className="d-flex align-items-center">
                    <img 
                      className="img-fluid flex-shrink-0 rounded" 
                      src={testimonial.image} 
                      alt={`${testimonial.name} testimonial`}
                      style={{width: '45px', height: '45px'}} 
                    />
                    <div className="ps-3">
                      <h6 className="fw-bold mb-1">{testimonial.name}</h6>
                      <small>{testimonial.profession}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Mee