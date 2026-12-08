import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getHomePortfolio } from "@/lib/products";
import ProductCard from "@/components/portfolio/ProductCard";
import arrow_right from "@/assets/images/svg/arrow-right.png";

const PortfolioAreaHomeOne = async () => {
  const items = await getHomePortfolio();

  return (
    <div className="wionsection-padding wiondefault-bg margin-30">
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
            <ProductCard key={item.slug} item={item} />
          ))}
        </div>
        <div className="wionp-btn wow">
          <Link className="wiondefault-btn" href="/work">
            View full projects
            <span className="wionbutton-icon">
              <Image className="arry1" src={arrow_right} alt="" />
              <Image className="arry2" src={arrow_right} alt="" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PortfolioAreaHomeOne;
