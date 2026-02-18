import React, { useContext, useState, useEffect } from "react";
import { Navbar, Nav, Button, Offcanvas } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { StoreContext } from "../../context/storeContext";

const CustomNavbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  const handleCloseOffcanvas = () => setShowOffcanvas(false);
  const handleShowOffcanvas = () => setShowOffcanvas(true);

  return (
    <Navbar expand="lg" className="navbar">
      <Navbar.Brand as={Link} to="/">
        <img src={assets.logo} alt="Logo" className="logo" />
      </Navbar.Brand>

      {/* Mobile Menu Toggle */}
      <Button
        variant="outline-primary"
        onClick={handleShowOffcanvas}
        className="d-lg-none"
      >
        <a href="#" className="square">
          <div classNmae="burgerwrap">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </a>
      </Button>

      {/* Mobile Offcanvas Menu */}
      <Offcanvas
        show={showOffcanvas}
        onHide={handleCloseOffcanvas}
        placement="end"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <div className="mobile-main-button">
              {/* Right Side Icons (also in desktop) 
              <Button  className="mobile-search-button" onClick={() => navigate('/search')}>
                <img src={assets.search_icon} alt="Search" /> Search
              </Button> */}
              <div className="mobile-cart-section">
                <Link
                  to="/cart"
                  onClick={handleCloseOffcanvas}
                  className="mobile-cart-button"
                >
                  <img src={assets.basket_icon} alt="Cart" />
                  <span
                    className={getTotalCartAmount() === 0 ? "" : "dot"}
                  ></span>
                  Cart
                </Link>
              </div>
              {/* My Orders & Logout Buttons (Separate) */}
              {token && (
                <Button
                  variant="outline-success"
                  className="mobile-orders-button"
                  onClick={() => {
                    navigate("/myorders");
                    handleCloseOffcanvas();
                  }}
                >
                  <img src={assets.bag_icon} alt="Orders" />
                  MyOrders
                </Button>
              )}
            </div>

            {token && (
              <Button
                variant="outline-danger"
                className="-logout-button"
                onClick={() => {
                  logout();
                  handleCloseOffcanvas();
                }}
              >
                <img src={assets.logout_icon} alt="Logout" /> Logout
              </Button>
            )}

            {!token && (
              <Button
                variant="outline-danger"
                className="sign-button"
                onClick={() => setShowLogin(true)}
              >
                Sign in
              </Button>
            )}
            {/* Navigation Links */}
            <Nav.Link
              as={Link}
              to="/"
              onClick={() => {
                setMenu("home");
                handleCloseOffcanvas();
              }}
              className={menu === "home" ? "active" : ""}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/products"
              onClick={() => {
                setMenu("menu");
                handleCloseOffcanvas();
              }}
              className={menu === "menu" ? "active" : ""}
            >
              Product
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about"
              onClick={() => {
                setMenu("about-us");
                handleCloseOffcanvas();
              }}
              className={menu === "about-us" ? "active" : ""}
            >
              About Us
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              onClick={() => {
                setMenu("contact-us");
                handleCloseOffcanvas();
              }}
              className={menu === "contact-us" ? "active" : ""}
            >
              Contact Us
            </Nav.Link>
          </Nav>

          {/* Social Icons */}
          <div className="icon mt-4">
            <a
              href="https://api.whatsapp.com/send?phone=+919994655487 kevinmasala&amp;text=Hi"
              className="whatsapp"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61573570895737"
              className="facebook"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a
              href="https://www.instagram.com/kevinpicklemasala/"
              className="instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Desktop Navigation */}
      <Navbar.Collapse id="basic-navbar-nav" className="d-none d-lg-flex">
        <Nav className="me-auto">
          <Nav.Link
            as={Link}
            to="/"
            onClick={() => setMenu("home")}
            className={menu === "home" ? "active" : ""}
          >
            Home
          </Nav.Link>
          <Nav.Link
            as={Link}
            to="/products"
            onClick={() => setMenu("menu")}
            className={menu === "menu" ? "active" : ""}
          >
            Product
          </Nav.Link>
          <Nav.Link
            as={Link}
            to="/about"
            onClick={() => setMenu("about-us")}
            className={menu === "about-us" ? "active" : ""}
          >
            About Us
          </Nav.Link>
          <Nav.Link
            as={Link}
            to="/contact"
            onClick={() => setMenu("contact-us")}
            className={menu === "contact-us" ? "active" : ""}
          >
            Contact Us
          </Nav.Link>
        </Nav>

        {/* Right Side Icons */}
        <div className="navbar-right">
          <Nav.Link href="#search">
            <img src={assets.search_icon} alt="Search Icon" />
          </Nav.Link>
          <div className="navbar-search-icon">
            <Link to="/cart">
              <img src={assets.basket_icon} alt="Basket Icon" />
            </Link>
            <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
          </div>
          {!token ? (
            <Button
              variant="outline-primary"
              className="signin-button"
              onClick={() => setShowLogin(true)}
            >
              Sign in
            </Button>
          ) : (
            <div className="navbar-profile">
              <img src={assets.profile_icon} alt="Profile" />
              <ul className="nav-profile-dropdown">
                <li onClick={() => navigate("/myorders")}>
                  <img src={assets.bag_icon} alt="Orders" /> <p>Orders</p>
                </li>
                <hr />
                <li onClick={logout}>
                  <img src={assets.logout_icon} alt="Logout" />
                  <p>Logout</p>
                </li>
              </ul>
            </div>
          )}
        </div>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default CustomNavbar;
