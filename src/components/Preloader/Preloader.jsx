import React, { useEffect, useState } from "react";
import "./Preloader.css"; 
import 'font-awesome/css/font-awesome.min.css'; 

const Preloader = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000); 

    return () => clearTimeout(timer);
  }, []);

  return loading ? (
    <div className="preloader-container">
      <div className="preloader-content">
        <div className="spinning-jar">
          <img src= "preloader/pickle-jar-icon.svg" alt="pickle" className="pickle" />
        </div>
      </div>
    </div>
  ) : (
    children
  );
};

export default Preloader;
