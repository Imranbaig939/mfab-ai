import React from "react";

export default function AboutHistory() {
  return (
    <div className="wiondefault-bg wionsection-padding margin-30">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 order-lg-2">
            <div
              className="wionabout-thumb aos-init"
              data-aos-delay="400"
              data-aos="fade-left"
            >
              <img
                src="/assets/images/portfolio/thumb11.png"
                alt="MFAB analytics"
              />
            </div>
          </div>
          <div className="col-lg-6  d-flex align-items-center">
            <div className="wiondefault-content">
              <div
                className="wionsub-title aos-init"
                data-aos-delay="400"
                data-aos="fade-up"
              >
                <p>Built for measurable outcomes</p>
              </div>
              <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">
                Our mission
              </h2>
              <p className="aos-init" data-aos-delay="600" data-aos="fade-up">
                To design and deliver IT systems that help organizations
                monitor, decide, and operate with confidence.
              </p>
              <p className="aos-init" data-aos-delay="700" data-aos="fade-up">
                We combine architecture, design, and engineering across data
                visualization, mobile apps, e-commerce, GIS, and process
                redesign.
              </p>
            </div>
          </div>
        </div>
        <div className="pt-130">
          <div className="row">
            <div className="col-lg-6">
              <div
                className="wionabout-thumb thumb2 aos-init"
                data-aos-delay="400"
                data-aos="fade-right"
              >
                <img
                  src="/assets/images/portfolio/me-app-912x600.png"
                  alt="MFAB mobile"
                />
              </div>
            </div>
            <div className="col-lg-6  d-flex align-items-center">
              <div className="wiondefault-content pl-30">
                <div
                  className="wionsub-title aos-init"
                  data-aos-delay="400"
                  data-aos="fade-up"
                >
                  <p>Software, insight, delivery</p>
                </div>
                <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">
                  Our vision
                </h2>
                <p className="aos-init" data-aos-delay="600" data-aos="fade-up">
                  To be a trusted IT partner for public and private teams that
                  need reliable digital platforms.
                </p>
                <p className="aos-init" data-aos-delay="700" data-aos="fade-up">
                  Every engagement should leave behind systems your people can
                  run, extend, and trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
