import Link from "next/link";
import React from "react";
import { MFAB_SERVICES } from "@/data/services-data";

export default function ServiceArea() {
  return (
    <section className="wionabout-section1 wiondefault-bg">
      <div className="container">
        <div className="wionsection-title">
          <div
            className="wionsub-title aos-init"
            data-aos-delay="400"
            data-aos="fade-up"
          >
            <p>What we do for you</p>
          </div>
          <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">
            Our IT services
          </h2>
        </div>
        {MFAB_SERVICES.map((service, index) => {
          const reverse = index % 2 === 1;
          return (
            <div
              key={service.id}
              className={`wionservice-main-box card-sticky${index > 0 ? " mt-80" : ""}`}
            >
              <div className="row">
                <div className={`col-lg-6${reverse ? " order-lg-2" : ""}`}>
                  <div className="wionservice-d-thumb">
                    <img src={service.image} alt={service.title} />
                  </div>
                </div>
                <div className="col-lg-6 d-flex align-items-center">
                  <div
                    className={`wiondefault-content ${reverse ? "pr-110" : "pl-110"}`}
                  >
                    <h3 className="title">
                      {String(index + 1).padStart(2, "0")}. {service.title}
                    </h3>
                    <p>{service.description}</p>
                    <div className="mt-50">
                      <div className="wionservice-d-data">
                        <ul>
                          {service.features.map((feature) => (
                            <li key={feature}>
                              <h4>{feature}</h4>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-50">
                      <Link className="wiondefault-btn" href={service.link}>
                        Explore more
                        <span className="wionbutton-icon">
                          <img
                            className="arry1"
                            src="/assets/images/svg/arrow-right.png"
                            alt=""
                          />
                          <img
                            className="arry2"
                            src="/assets/images/svg/arrow-right.png"
                            alt=""
                          />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
