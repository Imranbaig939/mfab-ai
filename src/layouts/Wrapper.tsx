import AnimationProvider from "@/common/AnimationProvider";
import ScrollToTop from "@/common/scroll-to-top";
import RouteAnalytics from "@/components/analytics/RouteAnalytics";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <AnimationProvider />
      <ScrollToTop />
      <RouteAnalytics />
    </>
  );
};

export default Wrapper;
