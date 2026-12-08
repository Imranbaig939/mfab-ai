
import PricingArea from './PricingArea'
import Wrapper from '@/layouts/Wrapper' 
import DividedArea from '@/common/DividedArea'
import FooterOne from '@/layouts/footers/FooterOne'
import HeaderThree from '@/layouts/headers/HeaderThree'

export default function Pricing() {
  return (
    <Wrapper>
      <HeaderThree />
      <PricingArea />
      <DividedArea />
      <FooterOne />
    </Wrapper>
  )
}
