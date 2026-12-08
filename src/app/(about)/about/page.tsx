import { Metadata } from 'next';
import AboutTwo from '@/components/abouts/about-2'

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about us and our mission.",
};

export default function AboutUs() {
  return (
     <AboutTwo />
  )
}


