import Link from "next/link";
import ProductMedia, { productTextStyle } from "@/components/portfolio/ProductMedia";
import {
  getPortfolioHref,
  type PortfolioItem,
} from "@/lib/portfolio-types";

type Props = {
  item: PortfolioItem;
  showMeta?: boolean;
  showDescription?: boolean;
  aosDelay?: number;
};

export default function ProductCard({
  item,
  showMeta = true,
  showDescription = false,
  aosDelay,
}: Props) {
  const text = productTextStyle(item);

  return (
    <div
      className={`wionp-wrap aos-init ${item.cls}`}
      data-aos-delay={aosDelay ?? item.dataAosDelay}
      data-aos="fade-up"
    >
      <div className="wionp-thumb">
        <Link href={getPortfolioHref(item)}>
          <ProductMedia item={item} variant="card" />
        </Link>
      </div>
      {showMeta ? (
        <div className="wionp-meta">
          <ul>
            <li>
              <Link href={getPortfolioHref(item)}>{item.category}</Link>
            </li>
            <li>
              <Link href={getPortfolioHref(item)}>{item.date}</Link>
            </li>
          </ul>
        </div>
      ) : null}
      <div className="wionp-content-wrap">
        <div className="wionp-title">
          <Link href={getPortfolioHref(item)}>
            <h3>{item.title}</h3>
          </Link>
          {showDescription && item.description ? (
            <p style={text.body}>{item.description}</p>
          ) : null}
        </div>
        <div className="wionp-btn-icon">
          <Link
            className="wionportfolio-btn"
            href={getPortfolioHref(item)}
            aria-label={`View ${item.title}`}
          >
            <i className="ri-arrow-right-up-line"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
