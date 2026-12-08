
import Wrapper from '@/layouts/Wrapper'
import AboutFaq from '../about-1/AboutFaq'
import HeroAboutThree from './HeroAboutThree'
import DividedArea from '@/common/DividedArea'
import AboutHistory from '../about-1/AboutHistory'
import FooterOne from '@/layouts/footers/FooterOne'
import AboutFeatures from '../about-1/AboutFeatures'
import HeaderThree from '@/layouts/headers/HeaderThree'
import FaqAreaHomeOne from '@/components/homes/home-2/FaqAreaHomeOne'
import BrandAreaHomeTwo from '@/components/homes/home-2/BrandAreaHomeTwo' 
import TeamAreaHomeThree from '@/components/homes/home-3/TeamAreaHomeThree'


export default function AboutThree() {
  return (
    <Wrapper>
      <HeaderThree />
      <HeroAboutThree />
      <DividedArea />
      <AboutHistory />
      <DividedArea />
      <BrandAreaHomeTwo />
      <AboutFeatures />
      <AboutFaq />
      <DividedArea />
      <TeamAreaHomeThree />
      <DividedArea />
      <FaqAreaHomeOne />
      <DividedArea />
      <FooterOne />
    </Wrapper>
  )
}
