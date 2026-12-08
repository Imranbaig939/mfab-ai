
import Wrapper from '@/layouts/Wrapper';
import HeroAreaHomeTwo from './HeroAreaHomeTwo';
import AboutAreaHomeTwo from './AboutAreaHomeTwo';
import HeaderTwo from '@/layouts/headers/HeaderTwo';
import ServiceAreaHomeTwo from './ServiceAreaHomeTwo';
import PortfolioAreaHomeTwo from './PortfolioAreaHomeTwo';
import DividedArea from '@/common/DividedArea';
import BrandAreaHomeTwo from './BrandAreaHomeTwo';
import HowWeWorkHomeOne from './HowWeWorkHomeOne';
import TestimonialHomeOne from './TestimonialHomeOne';
import FaqAreaHomeOne from './FaqAreaHomeOne';
import FooterTwo from '@/layouts/footers/FooterTwo';

const HomeTwo = () => {
  return (
    <Wrapper>
      <HeaderTwo />
      <HeroAreaHomeTwo />
      <AboutAreaHomeTwo />
      <ServiceAreaHomeTwo />
      <DividedArea />
      <PortfolioAreaHomeTwo />
      <DividedArea />
      <BrandAreaHomeTwo />
      <DividedArea />
      <HowWeWorkHomeOne />
      <TestimonialHomeOne />
      <FaqAreaHomeOne />
      <DividedArea />
      <FooterTwo />
    </Wrapper>
  );
};

export default HomeTwo;