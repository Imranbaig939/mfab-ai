"use client";

import { useHoverReveal } from "@/hooks/useHoverReveal";
import Link from "next/link";
import { MFAB_SERVICES } from "@/data/services-data";

export default function ServiceAreaHomeTwo() {
  useHoverReveal();

  return (
    <div className="wiondefault-bg z-index overflow-hidden">
      <div className="wionsection-padding">
        <div className="container">
          <div className="wionsection-title pb-56">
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

          <div className="wionservice-image-reveal-wraper">
            {MFAB_SERVICES.map((service) => (
              <div
                key={service.id}
                className="wionservice-wrap service02 wionimage-reveal-item p-relative wionhover-reveal-item"
              >
                <Link href={service.link} className="d-block">
                  <div className="wionservice-item wionservice-bg">
                    <div className="wionservice-wraper">
                      <div className="wionservice-title title2">
                        <h3>{service.title}</h3>
                      </div>
                      <div className="wionservice-icon">
                        <span className="wionbutton-icon icon2">
                          <img
                            className="arry1"
                            src="/assets/images/svg/arrow-dark.svg"
                            alt="arrow-dark"
                          />
                          <img
                            className="arry2 arry3"
                            src="/assets/images/svg/arrow.svg"
                            alt="arrow"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
                <div
                  className="wionhover-reveal-bg"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
