import React from 'react';
import './Header.css';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  return (
    <div className='header'>
      {/* Video Background */}
      <video autoPlay loop muted playsInline className="header-video">
        <source src="header_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="header-contents">
        <h2>Kevin Pickles</h2>
        <p>@Sofia Food Products</p>
        <button onClick={() => navigate('/products')}>View Products</button>
      </div>
      <a href="https://api.whatsapp.com/send?phone=9994655487 kevinmasala&amp;text=Hi" target="_blank" class="whatsapp-button">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" class="whatsapp-icon" />Chat with Us
      </a>
    </div>
  );
}

export default Header;
