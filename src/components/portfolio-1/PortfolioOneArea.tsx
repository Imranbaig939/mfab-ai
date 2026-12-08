import Link from "next/link";
import React from "react";
import { getCatalogPortfolio } from "@/lib/products";
import ProductCard from "@/components/portfolio/ProductCard";

export default async function PortfolioOneArea() {
  const items = await getCatalogPortfolio();

  return (
    <section className="wionabout-section1 wiondefault-bg">
      <div className="container">
        <div className="wionsection-title center max-width-750">
          <div
            className="wionsub-title aos-init"
            data-aos-delay="400"
            data-aos="fade-up"
          >
            <p>Our work speaks for us</p>
          </div>
          <h1 className="aos-init" data-aos-delay="500" data-aos="fade-up">
            Our projects
          </h1>
        </div>
        <div className="wionp-wraper">
          {items.map((item, index) => (
            <ProductCard
              key={item.slug}
              item={item}
              aosDelay={item.dataAosDelay || 100 + index * 120}
            />
          ))}
        </div>
        <div className="wionp-btn" style={{ marginTop: 24 }}>
          <Link className="wiondefault-btn" href="/work">
            View full projects
          </Link>
        </div>
      </div>
    </section>
  );
}
