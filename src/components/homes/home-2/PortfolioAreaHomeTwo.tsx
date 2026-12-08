import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getHome2Portfolio } from "@/lib/products";
import ProductCard from "@/components/portfolio/ProductCard";

export default async function PortfolioAreaHomeTwo() {
  const items = await getHome2Portfolio();

  return (
    <section className="wiondefault-bg z-index">
      <div className="wionsection-padding">
        <div className="container">
          <div className="wionsection-title center">
            <div
              className="wionsub-title aos-init"
              data-aos-delay="400"
              data-aos="fade-up"
            >
              <p>Our work speaks for us</p>
            </div>
            <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">
              Our projects
            </h2>
          </div>

          <div className="wionp-wraper">
            {items.map((item) => (
              <ProductCard
                key={item.slug}
                item={item}
                showMeta={false}
                showDescription
              />
            ))}
          </div>

          <div className="wionp-btn">
            <Link
              className="wiondefault-btn aos-init"
              data-aos-delay="1000"
              data-aos="fade-up"
              href="/work"
            >
              View full projects
              <span className="wionbutton-icon">
                <Image
                  className="arry1"
                  src="/assets/images/svg/arrow-right.png"
                  alt="arrow"
                  width={20}
                  height={20}
                />
                <Image
                  className="arry2"
                  src="/assets/images/svg/arrow-right.png"
                  alt="arrow"
                  width={20}
                  height={20}
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
