import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import Preloader from "./components/Preloader/Preloader";

// Pages
import Home from './pages/Home/Home';
import Cart from './pages/Crat/Cart';
import AboutPage from './components/AboutUs/About';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Verify from './pages/Verify/Verify';
import MyOrders from './pages/MyOrders/MyOrders';
import Products from './pages/Products/Products'; // ✅ Default export now works
import ContactUs from './pages/ContactUs/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}

      <div className='app'>
        <Preloader />
        <Navbar setShowLogin={setShowLogin} />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/verify' element={<Verify />} />
          <Route path='/myorders' element={<MyOrders />} />
          <Route path='/products' element={<Products />} /> {/* ✅ This now works */}
          <Route path='/contact' element={<ContactUs />} />
          <Route path='/privacy' element={<PrivacyPolicy />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
