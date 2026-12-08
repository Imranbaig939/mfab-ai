import PortfolioDetails from "@/components/single-portfolio";
import { getAllPortfolioSlugs, getPortfolioBySlug } from "@/lib/products";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllPortfolioSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPortfolioBySlug(slug);

  if (!item) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${item.title} | MFAB Work`,
    description: item.overview,
  };
}

export default async function WorkSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getPortfolioBySlug(slug);

  if (!item) {
    notFound();
  }

  return <PortfolioDetails item={item} />;
}
