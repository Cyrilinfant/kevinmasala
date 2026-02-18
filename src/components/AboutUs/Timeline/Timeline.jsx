import React, { useState, useEffect } from 'react';
import { Carousel } from 'react-bootstrap';
import "./Timeline.css";

const Timeline = () => {
  const timelineData = [
    { year: "1971", content: "My parents founded their company, Sofia Food Products, in Pondicherry, specializing in a range of pickles." },
    { year: "1980", content: "We launched with a special emphasis on non-vegetarian varieties, including prawn, dry fish, and fish pickles." },
    { year: "1995", content: "They aimed to expand their company across Pondicherry, bringing unique non-vegetarian pickles to every corner while preserving traditional flavors." },
    { year: "2010", content: "We planned to launch Kevin Pickles, featuring a range of aromatic spice blends and spicy powders designed to elevate both traditional and modern recipes." },
    { year: "2020", content: "The company was unfortunately shut down due to the challenges posed by the COVID-19 pandemic, which significantly impacted operations and market conditions." },
    { year: "2023", content: "The company has been reopened with advanced machinery and is now successfully managed by M. Aroquiassamy." },
    { year: "2025", content: "We will newly launch the brand Kevin Pickle & Masala, offering a fresh range of high-quality spice blends, powders, and flavorful pickles." },
  ];

  const [itemsPerSlide, setItemsPerSlide] = useState(window.innerWidth < 768 ? 1 : 2);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(window.innerWidth < 768 ? 1 : 2);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Function to group timeline data based on itemsPerSlide
  const groupItems = (data, itemsPerSlide) => {
    let grouped = [];
    for (let i = 0; i < data.length; i += itemsPerSlide) {
      grouped.push(data.slice(i, i + itemsPerSlide));
    }
    return grouped;
  };

  const groupedData = groupItems(timelineData, itemsPerSlide);

  return (
    <div className="row timeline-row">
      <h1 className="text-center journey-header">Our Journey</h1>
      <Carousel interval={3000} controls={true} indicators={true}>
        {groupedData.map((group, index) => (
          <Carousel.Item key={index}>
            <div className="d-flex justify-content-center">
              {group.map((item, idx) => (
                <div key={idx} className="timeline-content">
                  <h5 className="timeline-header">{item.year}</h5>
                  <p className="timeline-con">{item.content}</p>
                </div>
              ))}
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default Timeline;
