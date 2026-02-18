import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

// Offer Images from Public Folder
const offers = [
  "/spceloff/buy1get1.png",
  "/spceloff/freedelivery.png",
];

const Banner = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % offers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="offers-banner">
      <AnimatePresence mode="wait">
        <motion.img
          key={offers[index]}
          src={offers[index]}
          alt="Offer"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="offers-banner-image"
        />
      </AnimatePresence>
    </div>
  );
};

const ExploreMenu = ({ category, setCategory }) => {
  const menuRef = useRef(null);

  const scrollLeft = () => {
    menuRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    menuRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div className="explore-menu" id="explore-menu">
      {/* Banner Component */}
      <Banner />
      <div className="explore-menu-container">
        <button className="scroll-arrow left" onClick={scrollLeft}>
          Prev
        </button>
        <div className="explore-menu-list" ref={menuRef}>
          {menu_list.map((item, index) => {
            return (
              <div
                onClick={() =>
                  setCategory((prev) =>
                    prev === item.menu_name ? "All" : item.menu_name
                  )
                }
                key={index}
                className="explore-menu-list-item"
              >
                <img
                  className={category === item.menu_name ? "active" : ""}
                  src={item.menu_image}
                  alt=""
                />
                <p>{item.menu_name}</p>
              </div>
            );
          })}
        </div>
        <button className="scroll-arrow right" onClick={scrollRight}>
          Next
        </button>
      </div>

      <hr />
    </div>
  );
};

export default ExploreMenu;
