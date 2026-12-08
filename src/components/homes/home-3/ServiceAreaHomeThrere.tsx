"use client";

import Link from "next/link";
import { MFAB_SERVICES } from "@/data/services-data";

export default function ServiceAreaHomeThrere() {
  return (
    <div className="wiondefault-bg">
      <div className="wionsection-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 d-flex align-items-center">
              <div className="wiondefault-content">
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
                <p className="aos-init" data-aos-delay="600" data-aos="fade-up">
                  Data visualization, mobile apps, e-commerce websites, GIS,
                  business analysis, and process reengineering.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="wionservice-image-reveal-wraper">
                {MFAB_SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="wionservice-wrap wionimage-reveal-item p-relative wionhover-reveal-item"
                  >
                    <Link href={service.link} className="d-block">
                      <div className="wionservice-item wionservice-bg">
                        <div className="wionservice-wraper">
                          <div className="wionservice-title title2">
                            <h3>{service.shortTitle}</h3>
                          </div>
                          <div className="wionservice-icon">
                            <span className="wionbutton-icon icon2">
                              <img
                                className="arry1"
                                src="/assets/images/svg/arrow-dark.svg"
                                alt=""
                              />
                              <img
                                className="arry2 arry3"
                                src="/assets/images/svg/arrow.svg"
                                alt=""
                              />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
