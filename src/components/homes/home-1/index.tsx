import React from "react";
import Wrapper from "@/layouts/Wrapper";
import DividedArea from "@/common/DividedArea";
import TestimonialArea from "./TestimonialArea";
import HeroAreaHomeOne from "./HeroAreaHomeOne";
import HeaderOne from "@/layouts/headers/HeaderOne";
import ServiceAreaHomeOne from "./ServiceAreaHomeOne";
import PortfolioAreaHomeOne from "./PortfolioAreaHomeOne";
import TeamAreaHomeOne from "./TeamAreaHomeOne";
import BlogAreaHomeOne from "./BlogAreaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import { getHomePortfolio } from "@/lib/products";

const HomeOne = async () => {
  const projects = await getHomePortfolio();

  return (
    <Wrapper>
      <HeaderOne />
      <HeroAreaHomeOne />
      <DividedArea />
      <ServiceAreaHomeOne projects={projects} />
      <DividedArea />
      <PortfolioAreaHomeOne />
      <DividedArea />
      <TestimonialArea />
      <DividedArea />
      <TeamAreaHomeOne />
      <DividedArea />
      <BlogAreaHomeOne />
      <DividedArea />
      <FooterOne />
    </Wrapper>
  );
};

export default HomeOne;
