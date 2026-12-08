"use client";
import React, { useState } from "react";

interface FaqItem {
  title: string;
  year: string;
  description: string;
  image: string;
}

const faqData: FaqItem[] = [
  {
    title: "Analytic dashboards",
    year: "Ongoing",
    description:
      "Delivered PSDP and program monitoring dashboards covering approvals, allocations, releases, and utilization for decision-makers.",
    image: "/assets/images/svg/faq1.svg",
  },
  {
    title: "Mobile M&E apps",
    year: "Field",
    description:
      "Built mobile monitoring experiences so field teams can browse projects, search quickly, and stay aligned with central systems.",
    image: "/assets/images/svg/faq2.svg",
  },
  {
    title: "E-commerce platforms",
    year: "Commerce",
    description:
      "Implemented online storefronts with catalog, checkout, and operations tooling for product-led businesses.",
    image: "/assets/images/svg/faq3.svg",
  },
  {
    title: "GIS & process redesign",
    year: "Ops",
    description:
      "Combined map intelligence with business analysis and process reengineering to modernize how teams plan and monitor work.",
    image: "/assets/images/svg/faq4.svg",
  },
];

export default function AboutFaq() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const toggleFaq = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="wionsection-padding bg-heading wiondefault-bg mfab-ship-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 d-flex align-items-start">
            <div className="wiondefault-content content2 mfab-ship-heading">
              <div
                className="wionsub-title title2"
                data-aos="fade-up"
                data-aos-delay="100"
                data-aos-duration="700"
              >
                <p>Delivery highlights</p>
              </div>
              <h2
                data-aos="fade-up"
                data-aos-delay="200"
                data-aos-duration="700"
              >
                What we ship
              </h2>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="wionfaq-wrap1 mfab-ship-list">
              {faqData.map((faq, index) => {
                const isOpen = activeIndex === index;
                return (
                  <div
                    key={faq.title}
                    className={`wionfaq-item item2 ${isOpen ? "open" : ""}`}
                  >
                    <button
                      type="button"
                      className="wionfaq-header header2 mfab-ship-header"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <h3>{faq.title}</h3>
                      <h3>{faq.year}</h3>
                    </button>
                    <div
                      className="wionfaq-body body2"
                      aria-hidden={!isOpen}
                    >
                      <div className="wionfaq-data">
                        <p>{faq.description}</p>
                        <span className="mfab-ship-icon">
                          <img src={faq.image} alt="" width={72} height={72} />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
