 
"use client";

import React from "react";
import Slider from "react-slick";

import team_maryam from "@/assets/images/team/team2.png";
import team_fatima from "@/assets/images/team/team3.png";
import team_taha from "@/assets/images/team/team4.png";

interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  img: any;
}

// ✅ Testimonial Data
const testimonial_data: Testimonial[] = [
  {
    id: 1,
    text: "Working with this agency was a dream. They understood my vision immediately and transformed it into a calm, elegant brand that speaks directly to my audience. The branding and UI design elevated the whole product.",
    name: "Maryam Imran",
    role: "Creative Designer",
    img: team_maryam,
  },
  {
    id: 2,
    text: "I was blown away by the aesthetic and flow of the website they created. They captured the essence of the brand with sophistication and warmth. Clients now say they chose us because of how professional the experience feels.",
    name: "Fatima Imran",
    role: "Head of Development",
    img: team_fatima,
  },
  {
    id: 3,
    text: "The team turned complex ideas into a clean, reliable build. Delivery was smooth, the interface is easy to use, and the result looks as strong as it performs.",
    name: "Taha Kashif",
    role: "Webflow Expert",
    img: team_taha,
  },
];

// Slider Settings
const settings = {
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: false,
  autoplaySpeed: 5000,
  speed: 1000,
  infinite: false,
  arrows: false,
  dots: false,
  centerMode: true,
  centerPadding: "0px",
  lazyLoad: "progressive" as const,

 
  // appendDots: (dots: React.ReactNode) => (
  //   <ul
  //     style={{
  //       display: "flex",
  //       justifyContent: "center",
  //       gap: "16px",
  //       marginTop: "30px",
  //     }}
  //   >
  //     {dots}
  //   </ul>
  // ),


};

export default function TestimonialHomeOne() {
  return (
    <div className="wionsection-padding">
      <div className="container text-center">
        <div className="wionsection-title">
          <div
            className="wionsub-title aos-init"
            data-aos-delay="400"
            data-aos="fade-up"
          >
            <p>What people say</p>
          </div>
          <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">
            Testimonials
          </h2>
        </div>
 
        <Slider {...settings} className="wiont-slider-init2">
          {testimonial_data.map((item) => (
            <div className="wiont-item2" key={item.id}>
              <div className="wiont-wrap2">
                <div className="wiont-content2">
                  <h4>“{item.text}”</h4>
                </div>
                <div className="wiont-author-wrap2">
                  <div className="wiont-author-thumb2">
                    <img
                      src={item.img.src}
                      alt={item.name}
                      className="rounded-full mx-auto"
                      style={{ width: 60, height: 60, objectFit: "cover" }}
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
  );
}
