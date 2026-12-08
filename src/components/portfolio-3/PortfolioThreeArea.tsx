"use client";
import Link from "next/link";
import React from "react";
import Slider from "react-slick";
import {
  getPortfolioHref,
  type PortfolioItem,
} from "@/lib/portfolio-types";
import ProductMedia, { productTextStyle } from "@/components/portfolio/ProductMedia";

const settings = {
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  speechSynthesis: true,
  speed: 3000,
  infinite: true,
  arrows: false,
  pauseOnHover: false,
  cssEase: "linear",
  responsive: [
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2,
      },
    },
  ],
};

export default function PortfolioThreeArea({
  items,
}: {
  items: PortfolioItem[];
}) {
  const slides = [...items, ...items];

  return (
    <section className="wionabout-section1 wiondefault-bg">
      <div className="container">
        <div className="wionsection-title center max-width-750">
          <div
            className="wionsub-title aos-init"
            data-aos-delay="400"
            data-aos="fade-up"
          >
            <p>Our work speaks for us</p>
          </div>
          <h1 className="aos-init" data-aos-delay="500" data-aos="fade-up">
            Our projects
          </h1>
        </div>
      </div>
      <Slider
        {...settings}
        className="wionportfolio-slider-js-init aos-init"
        data-aos-delay="700"
        data-aos="fade-up"
      >
        {slides.map((item, index) => {
          const text = productTextStyle(item);
          return (
            <div className="wionp-wrap" key={`${item.slug}-${index}`}>
              <div className="wionp-thumb">
                <Link href={getPortfolioHref(item)}>
                  <ProductMedia item={item} variant="card" />
                </Link>
              </div>
              <div className="wionp-content-wrap">
                <div className="wionp-title">
                  <Link href={getPortfolioHref(item)}>
                    <h3 style={text.title}>{item.title}</h3>
                  </Link>
                  <p style={text.body}>{item.description}</p>
                </div>
                <div className="wionp-btn-icon">
                  <Link
                    className="wionportfolio-btn"
                    href={getPortfolioHref(item)}
                  >
                    <i className="ri-arrow-right-up-line"></i>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
    </section>
  );
}
