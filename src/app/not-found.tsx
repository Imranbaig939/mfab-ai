import DividedArea from "@/common/DividedArea";
import ErrorArea from "@/common/ErrorArea";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderThree from "@/layouts/headers/HeaderThree";

export const metadata = {
  title: "404 | MFAB",
  description: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <HeaderThree />
      <ErrorArea />
      <DividedArea />
      <FooterOne />
    </>
  );
}
