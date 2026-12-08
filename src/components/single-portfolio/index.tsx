import DividedArea from "@/common/DividedArea";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderThree from "@/layouts/headers/HeaderThree";
import Wrapper from "@/layouts/Wrapper";
import React from "react";
import PortfolioDetailsArea from "./PortfolioDetailsArea";
import { PortfolioItem } from "@/lib/products";

type Props = {
  item: PortfolioItem;
};

export default function PortfolioDetails({ item }: Props) {
  return (
    <Wrapper>
      <HeaderThree />
      <PortfolioDetailsArea item={item} />
      <DividedArea />
      <FooterOne />
    </Wrapper>
  );
}
