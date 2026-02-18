import React from "react";
import './About.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";
import MissionVision from "./MissionVision/MissionVision";
import Timeline from "./Timeline/Timeline";
import Quality from "./Quality/Quality";

const Banner = () => (

  <div className="container-fluid p-0">
    <div className="banner position-relative">
      <img
        src="products/about-bg.jpg"
        className="img-fluid"
        alt="Banner Image"
      />
      <div className="banner-text text-center position-absolute top-50 start-50 translate-middle text-white">
        <h1>Welcome to Kevin Pickles</h1>
        <h2 className="banner__heading inline-richtext h1">
          TASTE OF GENERATION
        </h2>
      </div>
    </div>
  </div>
);

const AboutUs = () => (
  <div className="container md-4">
    {/* <div className="text-center mt-4">
      <h1 className="about-header">About Us</h1>
    </div> */}
    <div className="row">
      <div className="col-md-4 mt-3">
        <img
          src="products/about1.jpg"
          className="rounded d-block mx-auto img-1"
          width="90%"
          height="70%"
          alt="about us"
        />
      </div>
      <div className="col-md-8 mt-3 about-col">
        <h3 className="title-1">
          We Are <span className="title1-span">Kevin Pickles</span>
        </h3>
        <h5 className="title-2">@sofia Food Products</h5>
        <p className="content-1">
          Kevin Pickles–A Tradition of Authentic Flavors At Kevin Pickles, tradition meets taste in every jar. 
          Founded by M. Aroquiassamy, we have been crafting homemade pickles and spice blends with passion and 
          authenticity for generations.Our journey is rooted in time-honored recipes, bringing the finest handcrafted 
          flavors to your kitchen.
        </p>
      </div>
    </div>
    <div className="row about-row2">
      <div className="col-md-8 mt-3">
      <p className="content-1">
      Whether it is zesty, homemade pickles, rich non-veg delicacies or signature spice blends, every product encapsulates the essence of our 
      dedication to purity and quality. Homemade pickles and masalas only uses handpicked ingredients
      bring real taste to the table. What is unique about Kevin Pickles? One of our core values is heritage and tradition.
      "Each blend of spices is ground and balanced to deliver bold, unforgettable flavors. We take pride in offering
      100% Made from Scratch, No unnatural ingredients—only authentic, tried-and-true flavor, as generations of Grandmas have perfected
      </p>
      </div>
      <div className="col-md-4 mt-3">
        <img
          src="products/about2.jpeg"
          className="rounded d-block mx-auto img-1"
          width="95%"
          height="83%"
          alt="about us"
        />
      </div>
    </div>
  </div>
);

const AboutPage = () => (
  <div id="about-page">
    <Banner />
    <AboutUs />
    <Quality/>
    <MissionVision/>
    <Timeline/> 
  </div>
);

export default AboutPage;
