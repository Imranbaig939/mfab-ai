

import React from 'react'

export default function HeroAboutTwo() {
  return (
    <section className="wionabout-section1 wiondefault-bg">
      <div className="container">
        <div className="wionsection-title">
          <div className="wionsub-title aos-init" data-aos-delay="400" data-aos="fade-up">
            <p>who we are</p>
          </div>
          <h1 className="aos-init" data-aos-delay="500" data-aos="fade-up">About us</h1>
        </div>
        <div className="row">
          <div className="col-lg-7 col-md-7">
            <div className="wionabout-hero-thumb thumb2 aos-init" data-aos-delay="700" data-aos="fade-up">
              <img src="assets/images/about/thumb10.png" alt="" />
            </div>
          </div>
          <div className="col-lg-5 col-md-5">
            <div className="wionabout-hero-thumb aos-init" data-aos-delay="800" data-aos="fade-up">
              <img src="assets/images/about/thumb11.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
