import Link from "next/link";
import Image from "next/image";
import React from "react";
import {
  PortfolioItem,
  getImageSrc,
  getPortfolioHref,
  getRelatedPortfolio,
} from "@/lib/products";
import ProductMedia, { productTextStyle } from "@/components/portfolio/ProductMedia";
import arrow_right from "@/assets/images/svg/arrow-right.png";

type Props = {
  item: PortfolioItem;
};

export default async function PortfolioDetailsArea({ item }: Props) {
  const related = await getRelatedPortfolio(item);
  const text = productTextStyle(item);

  return (
    <section className="wionabout-section1 wiondefault-bg">
      <div className="container">
        <div className="wionsection-title">
          <div
            className="wionsub-title aos-init"
            data-aos-delay="400"
            data-aos="fade-up"
          >
            <p>Our joy in the success of the project</p>
          </div>
          <h1
            className="aos-init"
            data-aos-delay="500"
            data-aos="fade-up"
            style={text.title}
          >
            {item.title}
          </h1>
        </div>
        <div
          className="wionp-d-wrapper aos-init"
          data-aos-delay="700"
          data-aos="fade-up"
        >
          <div className="wionp-d-thumb">
            <ProductMedia item={item} variant="hero" />
          </div>
          <div className="wionp-d-data-wrap mt-50">
            <div className="wionp-d-data-text">
              <ul>
                <li>
                  <span>Project Type:</span>
                  {item.projectType}
                </li>
                <li>
                  <span>Industry:</span>
                  {item.industry}
                </li>
                <li>
                  <span>Timeline:</span>
                  {item.timeline}
                </li>
                {item.liveUrl ? (
                  <li>
                    <Link
                      className="wiondefault-btn wionp-btn2"
                      href={item.liveUrl}
                      target={
                        item.liveUrl.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.liveUrl.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      View live project
                      <span className="wionbutton-icon">
                        <Image className="arry1" src={arrow_right} alt="" />
                        <Image className="arry2" src={arrow_right} alt="" />
                      </span>
                    </Link>
                  </li>
                ) : null}
                {item.brochurePath ? (
                  <li>
                    <Link
                      className="wiondefault-btn wionp-btn2"
                      href={item.brochurePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    >
                      Download brochure
                      <span className="wionbutton-icon">
                        <Image className="arry1" src={arrow_right} alt="" />
                        <Image className="arry2" src={arrow_right} alt="" />
                      </span>
                    </Link>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
          <div className="wionp-single-wrap">
            <div className="wionp-single-data mt-50">
              <h3>Overview</h3>
              <p style={text.body}>{item.overview}</p>
            </div>
            <div className="wionp-single-data pt-40">
              <h3>Challenge</h3>
              <p style={text.body}>{item.challenge}</p>
            </div>
            <div className="wionp-single-data pt-40">
              <h3>Approach</h3>
              <p style={text.body}>{item.approach}</p>
            </div>
          </div>
          {item.gallery
            .filter((image) => image !== item.heroImage)
            .map((image, index) => (
              <div className="wionp-single-thumb pt-40" key={`${image}-${index}`}>
                <ProductMedia
                  item={item}
                  variant="gallery"
                  src={getImageSrc(image)}
                  alt={`${item.title} gallery ${index + 1}`}
                />
              </div>
            ))}
          <div className="wionp-single-wrap">
            <div className="wionp-single-data">
              <h3>Key Features</h3>
              {item.featuresIntro ? (
                <p style={text.body}>{item.featuresIntro}</p>
              ) : null}
              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <h4 style={text.body}>{feature}</h4>
                  </li>
                ))}
              </ul>
            </div>
            <div className="wionp-single-data pt-40">
              <h3>Result</h3>
              <p style={text.body}>{item.result}</p>
            </div>
            {related.length > 0 ? (
              <div className="wionp-single-data pt-40">
                <h3>Related work</h3>
                <ul>
                  {related.map((relatedItem) => (
                    <li key={relatedItem.slug}>
                      <Link href={getPortfolioHref(relatedItem)}>
                        <h4>{relatedItem.title}</h4>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
