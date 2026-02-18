import React from 'react'
import "./MissionVision.css";

const MissionVision = () => (
  <div className="row">
    <div className="col-md-6 mission-side">
      <div className="row">
        <div className="col-md-6">
          <img
            src="products/mission.png"
            className="d-block mx-auto box-img"
            width="55%"
            height="82%"
            alt="Our Mission"
          />
        </div>
        <div className="col-md-6">
          <h3 className="box-header">Our Mission</h3>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          <p className="box-content">
            "Experience the rich heritage of South Indian cuisine with our
            premium, authentic recipes. Crafted for exceptional taste and
            freshness, we bring tradition to every bite."
          </p>
        </div>
      </div>
    </div>
    <div className="col-md-6 vision-side">
      <div className="row">
        <div className="col-md-6">
          <img
            src="products/vision.png"
            className="d-block mx-auto box-img"
            width="55%"
            height="82%"
            alt="Our Vision"
          />
        </div>
        <div className="col-md-6">
          <h3 className="box-header">Our Vision</h3>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          <p className="box-content">
            We promote healthier living with organic South Indian food. Our
            vision is to be a trusted global brand, blending tradition and
            innovation.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default MissionVision;
