import HeaderThree from "@/layouts/headers/HeaderThree";
import Wrapper from "@/layouts/Wrapper";
import HeroAboutTwo from "./HeroAboutTwo";
import DividedArea from "@/common/DividedArea";
import BannerAboutTwo from "./BannerAboutTwo"; 
import MissionAboutTwo from "./MissionAboutTwo";
import FeaturesAboutTwo from "./FeaturesAboutTwo";
import FaqAboutTwo from "./FaqAboutTwo";
import AboutTeam from "../about-1/AboutTeam";
import TestimonialHomeThree from "@/components/homes/home-3/TestimonialHomeThree";
import FooterOne from "@/layouts/footers/FooterOne";

  

export default function AboutTwo() {
  return (
    <Wrapper>
      <HeaderThree />
      <HeroAboutTwo />
      <DividedArea />
      <BannerAboutTwo />
      <DividedArea />
      <FeaturesAboutTwo />
      <MissionAboutTwo />
      <FaqAboutTwo />
      <DividedArea />
      <AboutTeam />
      <DividedArea />
      <TestimonialHomeThree />
      <DividedArea />
      <FooterOne />    
    </Wrapper>
  )
}
