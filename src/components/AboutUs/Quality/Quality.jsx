import React from "react";
import "./Quality.css";

const Quality = () => {
  return (
    <div className="quality-section mt-3">
      <div className="container text-center guality-con">
        <div className="row">
          <div className="col-md-4">
            <img
              src="/quality/fssai.png"
              className="d-block mx-auto quality-img"
              width="40%"
              height="82%"a
              alt="FSSAI Certified"
            />
            <p className="quality-content">
              We follow FSSAI guidelines to ensure our pickles meet the highest safety and quality standards.
            </p>
          </div>
          <div className="col-md-4">
            <img
              src="/quality/homemade.png"
              className="d-block mx-auto homemade-img"
              width="65%"
              height="82%"
              alt="Homemade Pickles"
            />
            <p className="homemade-content">
              Made with traditional recipes, our pickles retain the rich flavors of homemade goodness.
            </p>
          </div>
          <div className="col-md-4">
            <img
              src="/quality/Since.png"
              className="d-block mx-auto since-img"
              width="65%"
              height="82%"
              alt="Since Our Beginning"
            />
            <p className="quality-content">
              With years of experience, we have perfected the art of pickle-making, bringing joy to every bite.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quality;
