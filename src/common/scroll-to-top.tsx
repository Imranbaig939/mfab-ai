"use client";
import { useEffect, useRef, useState } from "react";

const ScrollToTop = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const pathLength = path.getTotalLength();
    path.style.strokeDasharray = `${pathLength} ${pathLength}`;
    path.style.strokeDashoffset = pathLength.toString();
    path.style.transition = "stroke-dashoffset 10ms linear";

    let ticking = false;
    let visible = false;

    const updatePath = () => {
      ticking = false;
      const scroll = window.scrollY;
      const height = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      path.style.strokeDashoffset = String(
        pathLength - (scroll * pathLength) / height,
      );
      const nextVisible = scroll > 50;
      if (nextVisible !== visible) {
        visible = nextVisible;
        setIsVisible(nextVisible);
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updatePath);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updatePath();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="paginacontainer" onClick={scrollToTop}>
      <div className={`progress-wrap ${isVisible ? "active-progress" : ""}`}>
        <svg
          className="progress-circle svg-content"
          width="100%"
          height="100%"
          viewBox="-1 -1 102 102"
        >
          <path
            ref={pathRef}
            d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
          />
        </svg>
        <div className="top-arrow">
          <svg
            width="12"
            height="20"
            viewBox="0 0 9 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.999999 1L8 8L1 15"
              stroke="#1D1D1B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ScrollToTop;
