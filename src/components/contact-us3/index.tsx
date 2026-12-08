
import DividedArea from '@/common/DividedArea'
import FooterOne from '@/layouts/footers/FooterOne'
import HeaderThree from '@/layouts/headers/HeaderThree'
import Wrapper from '@/layouts/Wrapper'
import React from 'react'
import Contactus3Area from './Contactus3Area'
import GoogleMap from '@/common/GoogleMap'

export default function Contactus3() {
  return (
    <Wrapper>
      <HeaderThree />
      <Contactus3Area />
      <DividedArea />
      <GoogleMap />
      <DividedArea />
      <FooterOne />
    </Wrapper>
  )
}
