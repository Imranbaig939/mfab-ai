export type PortfolioItem = {
  id: string;
  slug: string;
  title: string;
  img: string;
  category?: string;
  date?: string;
  description?: string;
  dataAosDelay: number;
  cls: string;
  showOnHome?: boolean;
  showOnHome2?: boolean;
  showOnHome3?: boolean;
  showInCatalog?: boolean;
  brochurePath?: string | null;
  heroImage: string;
  gallery: string[];
  projectType: string;
  industry: string;
  timeline: string;
  liveUrl?: string;
  overview: string;
  challenge: string;
  approach: string;
  featuresIntro?: string;
  features: string[];
  result: string;
  relatedSlugs: string[];
  imageMaxHeight: number;
  titleFontSize: number;
  bodyFontSize: number;
  heroMaxHeight: number;
};

export function getPortfolioHref(item: Pick<PortfolioItem, "slug">): string {
  return `/work/${item.slug}`;
}

export function getImageSrc(image: string): string {
  if (!image) return image;
  if (
    /^(https?:)?\/\//i.test(image) ||
    image.startsWith("data:") ||
    image.startsWith("blob:") ||
    image.startsWith("/")
  ) {
    return image;
  }
  return `/${image}`;
}

export function productDisplayStyle(
  item: Pick<
    PortfolioItem,
    "imageMaxHeight" | "titleFontSize" | "bodyFontSize" | "heroMaxHeight"
  >,
) {
  return {
    imageMaxHeight: `${item.imageMaxHeight || 480}px`,
    titleFontSize: `${item.titleFontSize || 28}px`,
    bodyFontSize: `${item.bodyFontSize || 16}px`,
    heroMaxHeight: `${item.heroMaxHeight || 640}px`,
  } as const;
}
