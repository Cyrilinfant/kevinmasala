import React from 'react';
import { Link } from 'react-router-dom'; // Import Link
import './footer.css';
import { assets } from '../../assets/assets';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faFacebook, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className='footer' id='footer'>
      <div className='footer-content'>
        {/* Left Section */}
        <div className='footer-content-left'>
          <div className="row">
            <div className="col-md-3">
              <img className='logo' src={assets.logo} alt='Company Logo' />
            </div>
            <div className="col-md-6">
              <ul>
                <li>
                  <FontAwesomeIcon icon={faPhone} className="footer-icon" /> +91 9994655487
                </li>
                <li>
                  <FontAwesomeIcon icon={faEnvelope} className="footer-icon " /> 
                  <a href='mailto:KevinPickleMasala@gmail.com' className="footer-email"> kevinpicklemasala@gmail.com</a>
                </li>
              </ul>
              <div className="footer-addres">
                <FontAwesomeIcon icon={faLocationDot} />
                <p className="footer-adds">No 6 Vijayalakshmi Nagar, Near Jothy Nagar Extension Opposite to Rto office, Mudaliarpet, Puducherry,605004, India.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className='footer-social-icons'>
                <a href="https://www.instagram.com/kevinpicklemasala/" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
                <a href="https://www.facebook.com/people/Kevin-Masala/pfbid02bB2VMCeno3WCUdnUYDwCMcz41ETgyVYwzS5hsTkhWXoUadDfhZFwiX4ix8NkLJEkl/" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faFacebook} />
                </a>
                <a href="https://api.whatsapp.com/send?phone=+919994655487 kevinmasala&amp;text=Hi" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faWhatsapp} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className='footer-company-link'>
              <ul>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/about'>About Us</Link></li>
                <li><Link to='/products'>Products</Link></li>
                <li><Link to='/contact'>Contact Us</Link></li>
                <li><Link to='/privacy'>Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <hr />
      <p className='footer-copyright'>Copyright 2025 © kevinmasala.com - All Rights Reserved.</p>
      <a href='mailto:hakiwave22@gmail.com' className="hakiwave">Developed By<span className="hakiwave-span"> Haki Wave </span> </a>
    </footer>
  );
};

export default Footer;
