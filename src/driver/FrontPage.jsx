import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/frontpage.css';

import logo from '../assets/logo.png';
import angkas1 from '../assets/angkas1.jpg';
import angkas2 from '../assets/angkas2.jpg';
import angkas3 from '../assets/angkas3.jpg';

const FrontPage = () => (
  <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', flexDirection: 'column', margin: 0, padding: 0 }}>
    <header className="header">
      <Link to="#home" className="logo">
        <img src={logo} alt="Charide" className="logo-img" />
        <span>Charide</span>
      </Link>
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-right">
        <Link to="/driver/login" className="driver-portal">🚗 Driver Portal</Link>
      </div>
    </header>
    <div className="page-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', margin: 0, padding: 0 }}>
      <section className="home" id="home">
        <div className="home-content">
          <h2>Safe, Fast & Reliable <br /> Motorcycle Rides</h2>
          <h3>Your Everyday Ride Partner</h3>
          <p>
            Charide is a motorcycle ride-hailing service designed to get you to your destination quickly and safely. 
            Avoid traffic, save time, and enjoy affordable rides with trained riders. Book anytime, anywhere!
          </p>
          <div className="btn-box">
            <Link to="/driver/signup" className="btn-primary">Sign Up</Link>
            <Link to="/driver/login" className="btn-outline">Log In</Link>
          </div>
        </div>
        <div className="pic">
          <div className="img1"><img src={angkas1} alt="Angkas Ride" /></div>
          <div className="img2"><img src={angkas2} alt="Motorcycle Taxi" /></div>
          <div className="pico">
            <div className="img3"><img src={angkas3} alt="Angkas App" /></div>
          </div>
        </div>
      </section>
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-box"><h3>500+</h3><p>Daily Rides</p></div>
          <div className="stat-box"><h3>50+</h3><p>Active Drivers</p></div>
          <div className="stat-box"><h3>4.9</h3><p>User Rating</p></div>
          <div className="stat-box"><h3>24/7</h3><p>Service Hours</p></div>
        </div>
      </section>
      <section className="about-section" id="about">
        <h2 className="section-heading">About <span>Charide</span></h2>
        <div className="about-container">
          <div className="about-image">
            <img src={angkas3} alt="Charide Character" />
          </div>
          <div className="about-features">
            <p className="about-text">Charide is ESSU's premier campus transport solution, connecting students and staff with reliable drivers for safe, affordable rides.</p>
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Verified Drivers</h4>
                  <p>All drivers are verified ESSU community members with proper documentation.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Quick Pickup</h4>
                  <p>Average pickup time of just 3 minutes within campus grounds.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Affordable Rates</h4>
                  <p>Student-friendly pricing starting at just ₱15 per ride.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="services-section" id="services">
        <h2 className="section-heading">Our <span>Services</span></h2>
        <p className="services-subtitle">Choose the ride that fits your needs</p>
        <div className="services-container">
          <div className="service-card">
            <div className="service-icon">🏍️</div>
            <h3>Motorcycle Ride</h3>
            <p>Fast and efficient single-passenger transport for quick trips around campus.</p>
            <p className="service-price">Starting ₱15</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🛺</div>
            <h3>Tricycle Ride</h3>
            <p>Comfortable rides for up to 3 passengers with luggage space.</p>
            <p className="service-price">Starting ₱25</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📅</div>
            <h3>Scheduled Pickup</h3>
            <p>Pre-book your ride for class schedules or important appointments.</p>
            <p className="service-price">Same rate</p>
          </div>
        </div>
      </section>
      <section className="driver-section">
        <h2>Become a Charide Driver</h2>
        <p>Earn money by providing rides to fellow ESSU students and staff</p>
        <Link to="/driver/signup" className="btn-driver">Register as Driver</Link>
      </section>
      <section className="contact-section" id="contact">
        <div className="contact-banner">
          <h2>Contact <span>Us</span></h2>
          <p>Have questions? We're here to help</p>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div>
                <h3>Location</h3>
                <p>ESSU Main Campus, Borongan City</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📞</div>
              <div>
                <h3>Phone</h3>
                <p>+63 912 345 6789</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p>support@charide.ph</p>
              </div>
            </div>
          </div>
          <form id="contactForm" className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" id="contactName" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" id="contactEmail" placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea id="contactMessage" placeholder="How can we help?" rows={5} required />
            </div>
            <button type="submit" className="btn-submit">Send Message</button>
          </form>
        </div>
      </section>
      <footer>
        <p>&copy; 2024 Charide. All rights reserved. ESSU Campus Transport</p>
      </footer>
    </div>
  </div>
);

export default FrontPage;
