import DividedArea from "@/common/DividedArea";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderThree from "@/layouts/headers/HeaderThree";
import Wrapper from "@/layouts/Wrapper";
import React from "react";
import PortfolioThreeArea from "./PortfolioThreeArea";
import { getCatalogPortfolio } from "@/lib/products";

export default async function PortfolioThree() {
  const items = await getCatalogPortfolio();

  return (
    <Wrapper>
      <HeaderThree />
      <PortfolioThreeArea items={items} />
      <DividedArea />
      <FooterOne />
    </Wrapper>
  );
}
