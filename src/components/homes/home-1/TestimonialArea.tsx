"use client";
import React from "react";
import Slider from "react-slick";
import team_maryam from "@/assets/images/team/team2.png";
import team_fatima from "@/assets/images/team/team3.png";
import team_taha from "@/assets/images/team/team4.png";

const setting = {
  slidesToShow: 3,
  slidesToScroll: 1,
  dots: true,
  infinite: false,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const testimonials = [
  {
    name: "Maryam Imran",
    role: "Creative Designer",
    image: team_maryam,
    quote:
      "“Working with this agency was a dream. They understood my vision and transformed it into a calm, elegant brand that speaks directly to my audience. The branding and UI design elevated the whole product.”",
  },
  {
    name: "Fatima Imran",
    role: "Head of Development",
    image: team_fatima,
    quote:
      "“I was blown away by the aesthetic and flow of the website they created. They captured the essence of the brand with sophistication and warmth. Clients now say they chose us because of how professional the experience feels.”",
  },
  {
    name: "Taha Kashif",
    role: "Webflow Expert",
    image: team_taha,
    quote:
      "“The team turned complex ideas into a clean, reliable build. Delivery was smooth, the interface is easy to use, and the result looks as strong as it performs.”",
  },
];

const TestimonialArea = () => {
  return (
    <div className="wiondefault-bg">
      <div className="wiont-section section" style={{ backgroundImage: "url(/assets/images/testimonial/t-bg.png)" }}>
        <div className="container">
          <div className="wionsection-title">
            <div className="wionsub-title aos-init" data-aos-delay="400" data-aos="fade-up">
              <p>What people say</p>
            </div>
            <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">Testimonials</h2>
          </div>
        </div>
        <div className="slick-wrapper">
          <Slider {...setting} className="slick-slide-active grid mcs-horizontal">
            {testimonials.map((item) => (
              <div className="element-item" key={item.name}>
                <div className="wiont-wrap">
                  <div className="wiont-content">
                    <h4>{item.quote}</h4>
                  </div>
                  <div className="wiont-author-wrap">
                    <div className="wiont-author-thumb">
                      <img
                        src={item.image.src}
                        alt={item.name}
                        style={{ width: 56, height: 56, objectFit: "cover" }}
                      />
                    </div>
                    <div className="wiont-author-data">
                      <h6>{item.name}</h6>
                      <p>{item.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default TestimonialArea;
