import React from 'react';
import './Footer.css';
import { assets } from '../../assets/assets';

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        
        {/* Left Section */}
        <div className="footer-section footer-left">
          <img src={assets.logo} alt="Company Logo" className="footer-logo" />
          <p>
            We deliver fresh and delicious food right to your door. 
            Our mission is to make your dining experience faster, easier, and tastier!
          </p>
          <div className="footer-social">
            <a href="#"><img src={assets.facebook_icon} alt="Facebook" /></a>
            <a href="#"><img src={assets.twitter_icon} alt="Twitter" /></a>
            <a href="#"><img src={assets.linkedin_icon} alt="LinkedIn" /></a>
          </div>
        </div>

        {/* Middle Section */}
        <div className="footer-section footer-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-section footer-right">
          <h2>Get In Touch</h2>
          <ul>
            <li>📞 +855 86 898 413</li>
            <li>📧 contact@yourcompany.com</li>
            <li>📍 Phnom Penh, Cambodia</li>
          </ul>
        </div>

      </div>

      <hr />

      <p className="footer-bottom">
        © {new Date().getFullYear()} Your Company Name. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
