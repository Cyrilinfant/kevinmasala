import React, { useState } from 'react';
import "./Contact.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faFacebook, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    message: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.number.trim()) {
      newErrors.number = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.number)) {
      newErrors.number = 'Phone number must be 10 digits';
    }
    if (!formData.message) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission (e.g., send data to an API)
      console.log('Form submitted:', formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', number: '', message: '' }); // Reset form
    } else {
      console.log('Form has errors');
    }
  };

  return (
    <>
    <section className="section-contactus">
      <h1 className="heading">Get In Touch!</h1>
      <p className="para">
        If you have any questions, feel free to send us a message. We usually respond within 24 hours.
      </p>
      <div className="container">
        <div className="contactForm">
          <div className="row">
            <div className="col-md-6">
              <form onSubmit={handleSubmit} noValidate>
                 <h1 className="sub-heading">Need Support Contact Us!</h1>
                 {/*
                <p className="para para2">
                  Contact us for a quote, help to join the team
                </p> */}
                {/* Name Input */}
                <div className="form-group">
                  <input
                    type="text"
                    className={`input ${errors.name ? 'is-invalid' : ''}`}
                    placeholder="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-label="Your Name"
                    aria-describedby="nameError" />
                  {errors.name && <div id="nameError" className="invalid-feedback">{errors.name}</div>}
                </div>
                {/* Email Input */}
                <div className="form-group">
                  <input
                    type="email"
                    className={`input ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="Your Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-label="Your Email"
                    aria-describedby="emailError" />
                  {errors.email && <div id="emailError" className="invalid-feedback">{errors.email}</div>}
                </div>
                {/* Phone Number Input */}
                <div className="form-group">
                  <input
                    type="tel"
                    className={`input ${errors.number ? 'is-invalid' : ''}`}
                    placeholder="Your Phone Number"
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                    aria-label="Your Phone Number"
                    aria-describedby="numberError" />
                  {errors.number && <div id="numberError" className="invalid-feedback">{errors.number}</div>}
                </div>
                {/* Message Textarea */}
                <div className="form-group">
                  <textarea
                    className={`input ${errors.message ? 'is-invalid' : ''}`}
                    cols="30"
                    rows="5"
                    placeholder="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    aria-label="Your Message"
                    aria-describedby="messageError"
                  ></textarea>
                  {errors.message && <div id="messageError" className="invalid-feedback">{errors.message}</div>}
                </div>
                {/* Submit Button */}
                <input type="submit" className="input submit" value="Send Message" />
              </form>
            </div>
            <div className="col-md-6 map-container">
              <div className="mapBg"></div>
              <div className="map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3903.7672685681787!2d79.80332227505914!3d11.921278288305862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTHCsDU1JzE2LjYiTiA3OcKwNDgnMjEuMiJF!5e0!3m2!1sen!2sin!4v1739619633257!5m2!1sen!2sin"
                  width="100%"
                  height="512"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="contact-block">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-5">
              <img src="contact images/pickle-img.png" className="pickle-img" alt="pickle-img" />
            </div>
            <div className="col-md-7">
              <h2 className="mt-5 block-header">
                Your thoughts matter to us! Whether it’s feedback, ideas, or just something you’d like to share, we’re here to listen. Let’s make something amazing together!
              </h2>
              <div className="row">
                <div className="col-md-12 mt-5">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="email">
                        <FontAwesomeIcon icon={faEnvelope} />
                        <span className="add-header">Email :</span>
                        <p className="contact-content">kevinpicklemasala@gmail.com</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="phone">
                        <FontAwesomeIcon icon={faPhone} />
                        <span className="add-header">Phone :</span>
                        <p className="contact-content">+91 9994655487</p>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-3">
                    <div className="col-md-6">
                      <div className="addres">
                        <FontAwesomeIcon icon={faLocationDot} />
                        <span className="add-header">Address :</span>
                        <p className="contact-content">No 6 Vijayalakshmi Nagar, Near Jothy Nagar Extension Opposite to Rto office, Mudaliarpet, Puducherry,605004, India.</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="socil-media">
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
              </div>
            </div>
          </div>
        </div>
      </section>
      </>
  );
};

export default ContactUs;