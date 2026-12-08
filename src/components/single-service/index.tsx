import Wrapper from "@/layouts/Wrapper"; 
import DividedArea from "@/common/DividedArea";
import FooterOne from "@/layouts/footers/FooterOne";
import ServiceDetailsArea from "./ServiceDetailsArea";
import HeaderThree from "@/layouts/headers/HeaderThree";

export default function ServiceDetails() {
	return (
		<Wrapper>
			<HeaderThree />
      <ServiceDetailsArea />
			<DividedArea />
			<FooterOne />
		</Wrapper>
	);
}
