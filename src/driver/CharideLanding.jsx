import React from 'react';
import './charide-landing.css';
import rider1 from '../assets/angkas1.jpg';
import rider2 from '../assets/angkas2.jpg';
import rider3 from '../assets/angkas3.jpg';

const CharideLanding = () => (
  <div className="charide-landing-bg">
    <nav className="charide-navbar">
      <div className="charide-navbar-content">
        <div className="charide-logo">Charide</div>
        <div className="charide-nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#driver" className="charide-driver-btn">🚗 Driver Portal</a>
      </div>
    </nav>
    <section className="charide-hero">
      <div className="charide-hero-content">
        <div className="charide-hero-left">
          <h1 className="charide-headline">Safe, Fast & Reliable<br />Motorcycle Rides</h1>
          <h2 className="charide-subheadline">Your Everyday Ride Partner</h2>
          <p className="charide-desc">
            Charide is a motorcycle ride-hailing service designed to get you to your destination quickly and safely. Avoid traffic, save time, and enjoy affordable rides with trained riders. Book anytime, anywhere!
          </p>
          <div className="charide-btn-group">
            <a href="#signup" className="charide-btn-primary">Sign Up</a>
            <a href="#login" className="charide-btn-outline">Log In</a>
          </div>
        </div>
        <div className="charide-hero-right">
          <div className="charide-rider-card"><img src={rider1} alt="Rider 1" /></div>
          <div className="charide-rider-card"><img src={rider2} alt="Rider 2" /></div>
          <div className="charide-rider-card"><img src={rider3} alt="Rider 3" /></div>
        </div>
      </div>
    </section>
  </div>
);

export default CharideLanding;
