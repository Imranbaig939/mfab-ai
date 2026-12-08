"use client";
import React from "react";
import { useHoverReveal } from "@/hooks/useHoverReveal";
import Link from "next/link";
import {
  getPortfolioHref,
  type PortfolioItem,
} from "@/lib/portfolio-types";

type Props = {
  projects: PortfolioItem[];
};

const ServiceAreaHomeOne = ({ projects }: Props) => {
  useHoverReveal();

  return (
    <div className="wionsection-padding bg-heading">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 d-flex align-items-center">
            <div className="wiondefault-content content2">
              <div
                className="wionsub-title title2 aos-init"
                data-aos-delay="400"
                data-aos="fade-up"
              >
                <p>What we do for you</p>
              </div>
              <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">
                Our projects
              </h2>
              <p className="aos-init" data-aos-delay="600" data-aos="fade-up">
                Five live engagements across analytics, mobile utilities,
                payments UI, monitoring apps, and brand identity—built for
                real decision-makers.
              </p>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="wionservice-image-reveal-wraper">
              {projects.map((project) => (
                <div
                  key={project.slug}
                  className="wionservice-wrap wionimage-reveal-item p-relative wionhover-reveal-item"
                >
                  <Link href={getPortfolioHref(project)} className="d-block">
                    <div className="wionservice-item">
                      <div className="wionservice-wraper">
                        <div className="wionservice-title">
                          <h3>{project.title}</h3>
                        </div>
                        <div className="wionservice-icon">
                          <span className="wionbutton-icon icon2">
                            <img
                              className="arry1"
                              src="/assets/images/svg/arrow-white.svg"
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
                  <div
                    className="wionhover-reveal-bg"
                    style={{ backgroundImage: `url(${project.img})` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceAreaHomeOne;
