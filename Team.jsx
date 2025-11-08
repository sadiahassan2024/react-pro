import React from 'react'

// Import all team member images
import team1 from '../assets/img/team-1.jpg'
import team2 from '../assets/img/team-2.jpg'
import team3 from '../assets/img/team-3.jpg'
import team4 from '../assets/img/team-4.jpg'

const Team = () => {
  return (
    <div>
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: 600}}>
            <h1 className="mb-3">Property Agents</h1>
            <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
          </div>
          <div className="row g-4">
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="team-item rounded overflow-hidden">
                <div className="position-relative">
                  <img className="img-fluid" src={team1} alt="Team Member 1" />
                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-facebook-f" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-twitter" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-instagram" /></a>
                  </div>
                </div>
                <div className="text-center p-4 mt-3">
                  <h5 className="fw-bold mb-0">John Smith</h5>
                  <small>Senior Property Agent</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="team-item rounded overflow-hidden">
                <div className="position-relative">
                  <img className="img-fluid" src={team2} alt="Team Member 2" />
                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-facebook-f" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-twitter" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-instagram" /></a>
                  </div>
                </div>
                <div className="text-center p-4 mt-3">
                  <h5 className="fw-bold mb-0">Sarah Johnson</h5>
                  <small>Property Consultant</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="team-item rounded overflow-hidden">
                <div className="position-relative">
                  <img className="img-fluid" src={team3} alt="Team Member 3" />
                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-facebook-f" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-twitter" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-instagram" /></a>
                  </div>
                </div>
                <div className="text-center p-4 mt-3">
                  <h5 className="fw-bold mb-0">Michael Brown</h5>
                  <small>Real Estate Specialist</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
              <div className="team-item rounded overflow-hidden">
                <div className="position-relative">
                  <img className="img-fluid" src={team4} alt="Team Member 4" />
                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-facebook-f" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-twitter" /></a>
                    <a className="btn btn-square mx-1" href="#"><i className="fab fa-instagram" /></a>
                  </div>
                </div>
                <div className="text-center p-4 mt-3">
                  <h5 className="fw-bold mb-0">Emily Davis</h5>
                  <small>Marketing Director</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Team