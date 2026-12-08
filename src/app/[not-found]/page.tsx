import DividedArea from "@/common/DividedArea";
import ErrorArea from "@/common/ErrorArea";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderThree from "@/layouts/headers/HeaderThree"; 
 

 
export const metadata = {
	title: "404 | WION - Creative Agency & Portfolio Next.js Template",
	description: "A simple Next.js app using the App Router",
};


const index = () => {
  return (
    <>
      <HeaderThree />
      <ErrorArea />      
      <DividedArea />
      <FooterOne />
    </>
  );
};

export default index;