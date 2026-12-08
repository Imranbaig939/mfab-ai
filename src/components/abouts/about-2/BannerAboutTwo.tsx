"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function BannerAboutTwo() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const split = new SplitText(".mfab-about-banner__text .WION_text_invert_2", {
      type: "lines",
    });

    split.lines.forEach((line: Element) => {
      gsap.to(line, {
        backgroundPositionX: 0,
        ease: "none",
        scrollTrigger: {
          trigger: line,
          scrub: 1,
          start: "top 85%",
          end: "bottom center",
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      split.revert();
    };
  }, []);

  return (
    <div className="wionsection-padding bg-heading mfab-about-banner">
      <div className="container">
        <div className="mfab-about-banner__grid">
          <div className="mfab-about-banner__text">
            <div className="wionabout-content3 pt-0 WION_text_invert_2">
              <div className="wiontitle">Welcome to MFAB,</div>
              <div className="wiontitle">an IT services partner</div>
              <div className="wiontitle">building software, dashboards,</div>
              <div className="wiontitle">apps and digital systems.</div>
            </div>
          </div>

          <div className="mfab-about-banner__media">
            <div className="mfab-about-banner__dashboard">
              <img
                src="/assets/images/portfolio/thumb11.png"
                alt="Analytics dashboard project"
              />
            </div>
            <div className="mfab-about-banner__phones">
              <figure className="mfab-about-banner__phone">
                <img
                  src="/assets/images/portfolio/billbata-dashboard.jpg"
                  alt="BillBata mobile app"
                />
              </figure>
              <figure className="mfab-about-banner__phone">
                <img
                  src="/assets/images/portfolio/me-app-623x624.png"
                  alt="M&E App mobile screens"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
