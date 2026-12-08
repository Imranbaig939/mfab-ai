import React from "react";
import { MFAB_SERVICES } from "@/data/services-data";

const primary = MFAB_SERVICES[0];

export default function ServiceDetailsArea() {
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
          <h1 className="aos-init" data-aos-delay="500" data-aos="fade-up">
            {primary.title}
          </h1>
        </div>
        <div
          className="wionservice-d-wrapper aos-init"
          data-aos-delay="700"
          data-aos="fade-up"
        >
          <div className="wionservice-d-thumb">
            <img src={primary.image} alt={primary.title} />
          </div>
          <div className="wionservice-single-wrap">
            <div className="wionservice-single-data mt-50">
              <h3>Overview</h3>
              <p>{primary.description}</p>
              <p>
                From ministry-scale analytic dashboards to operational KPI
                boards, MFAB designs visualization systems that stay usable for
                both technical and non-technical stakeholders.
              </p>
            </div>
            <div className="wionservice-single-data pt-40">
              <h3>What we offer</h3>
              <p>End-to-end dashboard and visualization delivery</p>
              <ul>
                {primary.features.map((feature) => (
                  <li key={feature}>
                    <h4>{feature}</h4>
                  </li>
                ))}
                <li>
                  <h4>Filters, map views, and ministry/province breakdowns</h4>
                </li>
                <li>
                  <h4>Training and handover for your teams</h4>
                </li>
              </ul>
            </div>
          </div>
          <div className="wionservice-single-thumb pt-40">
            <img
              src="/assets/images/portfolio/thumb11.png"
              alt="Dashboard detail"
            />
          </div>
          <div className="wionservice-single-wrap mt-40">
            <div className="wionservice-single-data">
              <h3>Why you need it</h3>
              <p>
                Decisions improve when leaders can see status, spend, and risk
                without waiting on manual reports.
              </p>
              <ul>
                <li>
                  <h4>
                    Replace spreadsheet silos with a single source of truth.
                  </h4>
                </li>
                <li>
                  <h4>
                    Spot overruns, utilization gaps, and bottlenecks earlier.
                  </h4>
                </li>
                <li>
                  <h4>
                    Align field apps, GIS layers, and finance views in one
                    stack.
                  </h4>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
