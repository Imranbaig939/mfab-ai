"use client";
import React, { useEffect } from 'react'

export default function HowWeWorkHomeOne() {

     useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".wionp-img-expand-wrap");

    // define handler once
    const handleMouseOver = (event: Event) => {
      items.forEach((otherItem) => {
        otherItem.classList.remove("expand");
      });
      (event.currentTarget as HTMLElement).classList.add("expand");
    };

    if (items.length) {
      items.forEach((item) => {
        item.addEventListener("mouseover", handleMouseOver);
      });
    }

    const handleResize = () => {
      console.log("window resized");
    };
    window.addEventListener("resize", handleResize);

    // ✅ cleanup properly
    return () => {
      items.forEach((item) => {
        item.removeEventListener("mouseover", handleMouseOver);
      });
      window.removeEventListener("resize", handleResize);
    };
  }, []);




  return (
    <section className="wiondefault-bg">
      <div className="wionsection-padding2">
        <div className="container">
          <div className="wionsection-title center">
            <div className="wionsub-title aos-init" data-aos-delay="400" data-aos="fade-up">
              <p>How we work</p>
            </div>
            <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">Our process</h2>
          </div>
          <div className="wionp-image-expand">
            <div className="wionp-img-expand-wrap expand" style={{ backgroundImage: 'url(/assets/images/portfolio/p1.png)' }}>
              <div className="wionp-expand-icon">
                <img src="assets/images/portfolio/icon1.svg" alt="" />
              </div>
              <div className="wionp-expand-text content-rotate">
                <h3>1. Discover</h3>
              </div>
              <div className="wionp-expand-text">
                <h3>1. Discover</h3>
                <p>We begin with in-depth discovery sessions to fully understand your brand.</p>
              </div>
            </div>
            <div className="wionp-img-expand-wrap" style={{ backgroundImage: 'url(/assets/images/portfolio/p2.jpg)' }}>
              <div className="wionp-expand-icon">
                <img src="assets/images/portfolio/icon2.svg" alt="" />
              </div>
              <div className="wionp-expand-text content-rotate">
                <h3>2. Define</h3>
              </div>
              <div className="wionp-expand-text">
                <h3>2. Define</h3>
                <p>We create a clear roadmap. It’s strategy meets creativity to set the foundation.</p>
              </div>
            </div>
            <div className="wionp-img-expand-wrap" style={{ backgroundImage: 'url(/assets/images/portfolio/p3.jpg)' }}>
              <div className="wionp-expand-icon">
                <img src="assets/images/portfolio/icon3.svg" alt="" />
              </div>
              <div className="wionp-expand-text content-rotate">
                <h3>3. Design</h3>
              </div>
              <div className="wionp-expand-text">
                <h3>3. Design</h3>
                <p>We explore brand identity, UI/UX, layouts, typography, and interaction design. </p>
              </div>
            </div>
            <div className="wionp-img-expand-wrap" style={{ backgroundImage: 'url(/assets/images/portfolio/p4.jpg)' }}>
              <div className="wionp-expand-icon">
                <img src="assets/images/portfolio/icon4.svg" alt="" />
              </div>
              <div className="wionp-expand-text content-rotate">
                <h3>4. Develop</h3>
              </div>
              <div className="wionp-expand-text">
                <h3>4. Develop</h3>
                <p>We turn static designs into high-performance, scalable digital experiences.</p>
              </div>
            </div>
            <div className="wionp-img-expand-wrap" style={{ backgroundImage: 'url(/assets/images/portfolio/p5.jpg)' }}>
              <div className="wionp-expand-icon">
                <img src="assets/images/portfolio/icon5.svg" alt="" />
              </div>
              <div className="wionp-expand-text content-rotate">
                <h3>5. Deliver</h3>
              </div>
              <div className="wionp-expand-text">
                <h3>5. Deliver</h3>
                <p>We ensure a smooth launch & provide ongoing support to help your brand thrive.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
