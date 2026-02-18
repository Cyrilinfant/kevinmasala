import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./Products.css";
import { useNavigate } from "react-router-dom";

// Slider settings for main banner
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: true,
};

// Slider products data
const sliderProducts = [
  { id: 1, image: "/offers/img1.png" },
  { id: 2, image: "/offers/img2.png" },
  { id: 3, image: "/offers/img3.png" },
];

// Product details data
const productDetails = [
  { name: "Lemon Pickle", image: "/details-img/Lemon.jpg", ingredients: "Lemon Pieces, Oil, Salt, Vinegar, Chilly Powder, Mustard and other Spices" },
  { name: "Mango Pickle", image: "/details-img/Mango.jpg", ingredients: "Mango Pieces, Oil, Salt, Vinegar, Chilly Powder, Mustard and other Spices" },
  { name: "Garlic Pickle", image: "/details-img/Garlic.jpg", ingredients: "Garlic Pieces, Oil, Salt, Vinegar, Chilly Powder, Mustard and other Spices" },
  { name: "Narthangai Pickle", image: "/details-img/Kavin Masala.png", ingredients: "Narthangai Pieces, Oil, Salt, Vinegar, Chilly Powder, Mustard and other Spices" },
  { name: "Nethili Dry Fish Pickle", image: "/details-img/Nethili.jpg", ingredients: "Nethili Dry Fish Pieces, Oil, Salt, Vinegar, Chilly Powder, Mustard and other Spices" },
  { name: "Piece Dry Fish Pickle", image: "/details-img/PieceDry.jpg", ingredients: "Piece Dry Fish Pieces, Oil, Salt, Vinegar, Chilly Powder, Mustard and other Spices" },
  { name: "Sennangunni Podi", image: "/details-img/DryFishpowder.jpg", ingredients: "Dry Baby Shrimp, Salt, Chilly Powder, Mustard and other Spices" },
  { name: "Idli Podi", image: "/details-img/idly podi.jpeg", ingredients: "Urad Dal, Chana Dal, Dry Red Chillies, Oil, Sesame Seeds, Black Peppercorns, Cumin Seeds, Asafoetida, Salt, Curry Leaves" },
];

// Testimonial data
const testimonials = [
  {
    img: "/costomer/pro.png",
    name: "Antonyjona",
    rating: 5,
    review: "I was pleasantly surprised to receive my order in Chennai the very next day super quick delivery! The pickle came securely packed, and the flavor really exceeded my expectations. I also appreciated the little spoon that came with it. ",
  },
  {
    img: "/costomer/cos-6.PNG",
    name: "Reegan Thomas",
    rating: 5,
    review: "I am in Chennai and I received my order the very next day, which was great. The pickle was packed well, and the taste was better than I expected. I also got a small spoon that fits perfectly with the pickle jar. Overall, I’m happy with the product. Thank you😊",
  },
  {
    img: "/costomer/cos-3.jpg",
    name: "Anto Ny",
    rating: 5,
    review: "Super fast delivery and tasty pickle!I ordered their product online, and it was delivered within a day. The pickle was very tasty and nicely spicy. The packaging was also of great quality. Definitely worth it! I highly recommend it!",
  },
  {
    img: "/costomer/cos-2.jpeg",
    name: "Vijay Prabhakaran",
    rating: 5,
    review: "Fantastic Experience and Delicious Pickle. I placed an order online, and to my surprise, the delivery was super quick arrived the very next day. The pickle had an amazing balance of flavor and spice, truly mouthwatering.",
  },
  {
    img: "/costomer/cos-4.jpeg",
    name: "Marshal Hp",
    rating: 5,
    review: "stumbled upon this brand while browsing online and decided to give it a shot. Honestly, I didn’t expect much but wow, it blew me away.The delivery was lightning fast, and the moment I opened the jar, the aroma hit me in the best way. ",
  },
  {
    img: "/costomer/cos-5.jpg",
    name: "VIJAY 0712",
    rating: 5,
    review: "Impressed Beyond Expectations.I ordered their pickle online and was genuinely impressed by the speed of delivery it arrived within 24 hours. The flavor was bold, authentic, and perfectly spiced. Even the packaging felt thoughtfully done and high quality. ",
  },
];

// Render stars for rating
const renderStars = (count) => {
  return Array.from({ length: 5 }, (_, i) => (
    <i key={i} className={`fas fa-star ${i < count ? "text-warning" : "text-muted"}`}></i>
  ));
};

// Slider settings for testimonials
const testimonialSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    { breakpoint: 768, settings: { slidesToShow: 1 } },
    { breakpoint: 992, settings: { slidesToShow: 2 } },
  ],
};

const Products = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Main Banner Slider */}
      <div className="container-fluid mx-auto my-4">
        <Slider {...settings}>
          {sliderProducts.map((product) => (
            <div key={product.id} className="product-slide text-center">
              <img src={product.image} alt={`Product ${product.id}`} className="product-image mx-auto" />
            </div>
          ))}
        </Slider>
      </div>
      <a href="https://api.whatsapp.com/send?phone=9994655487 kevinmasala&amp;text=Hi" target="_blank" class="whatsapp-button">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" class="whatsapp-icon" />Chat with Us
      </a>

      {/* Product Details Section */}
      <section className="details-section container mt-5">
        <div className="row">
          {productDetails.map((product, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="details-card rounded">
                <img src={product.image} className="rounded mx-auto d-block details-img " alt={product.name} />
                <div className="details-info text-center">
                  <h3 className="details-header">{product.name}</h3>
                  <h5 className="details-header2 mt-2">Ingredients:</h5>
                  <p>{product.ingredients}</p>
                  <p>Contains permitted Class II preservatives. No added color powder.</p>
                  <button onClick={() => navigate("/")} className="buy-now-button">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Testimonials Section */}
      <div className="container-fluid testimonial-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="display-5 text-capitalize mb-3">
              Our Costomer<span className="title-highlight"> Reviews</span>
            </h1>
            <p className="text-muted ">
               Each jar is packed with flavor and care — and our customers can’t get enough! Here's how they describe their pickle experience
            </p>
          </div>
          <Slider {...testimonialSettings}>
            {testimonials.map((item, index) => (
              <div key={index} className="testimonial-item shadow rounded p-4 bg-white mx-2">
                <div className="testimonial-quote text-primary">
                  <i className="fa fa-quote-right fa-2x"></i>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="rounded-circle"
                    style={{ width: "70px", height: "70px", objectFit: "cover" }}
                  />
                  <div className="ms-3">
                    <h5 className="mb-1">{item.name}</h5>
                    <p className="mb-0 small text-muted">{item.profession}</p>
                    <div className="d-flex">{renderStars(item.rating)}</div>
                  </div>
                </div>
                <p className="mb-0 text-muted">{item.review}</p>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
};

export default Products;
