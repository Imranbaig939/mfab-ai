import Link from "next/link";
import React from "react";
import { getHome3Portfolio } from "@/lib/products";
import ProductMedia, { productTextStyle } from "@/components/portfolio/ProductMedia";
import { getPortfolioHref } from "@/lib/portfolio-types";

export default async function PortfolioAreaHomeThree() {
  const items = (await getHome3Portfolio()).slice(0, 4);

  return (
    <section className="wiondefault-bg margin-30 wionp-sticky-section">
      <div className="wionsection-padding wionp-sticky">
        <div className="container">
          <div className="wionsection-title center">
            <div
              className="wionsub-title aos-init"
              data-aos-delay="400"
              data-aos="fade-up"
            >
              <p>Our work speaks for us</p>
            </div>
            <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">
              Our projects
            </h2>
          </div>
          <div className="wionportfolio-row">
            {items.map((item) => {
              const text = productTextStyle(item);
              return (
                <div className="wionp-wrap card-sticky" key={item.slug}>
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
          </div>
          <div
            className="wionp-btn aos-init"
            data-aos-delay="500"
            data-aos="fade-up"
          >
            <Link className="wiondefault-btn" href="/work">
              View full projects
              <span className="wionbutton-icon">
                <img
                  className="arry1"
                  src="assets/images/svg/arrow-right.png"
                  alt=""
                />
                <img
                  className="arry2"
                  src="assets/images/svg/arrow-right.png"
                  alt=""
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
